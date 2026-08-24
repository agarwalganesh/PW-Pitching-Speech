const db = require('../models/db');
const { generatePitchSections } = require('../services/pitchGenerator');

function getAllPitches(req, res) {
  try {
    const { counselor_id, vertical_id, status, search } = req.query;
    let pitches = db.getTable('pitches');

    // If counselor role, filter to their pitches unless super_admin or dept_head
    if (req.user && req.user.role === 'counselor') {
      const counselor = db.findOne('counselors', c => c.user_id === req.user.id);
      if (counselor) {
        pitches = pitches.filter(p => p.counselor_id === counselor.id);
      }
    } else if (counselor_id) {
      pitches = pitches.filter(p => p.counselor_id === counselor_id);
    }

    if (vertical_id) {
      pitches = pitches.filter(p => p.vertical_id === vertical_id);
    }

    if (status) {
      pitches = pitches.filter(p => p.status.toLowerCase() === status.toLowerCase());
    }

    if (search) {
      const q = search.toLowerCase();
      pitches = pitches.filter(p =>
        p.student_name.toLowerCase().includes(q) ||
        p.parent_name.toLowerCase().includes(q) ||
        p.contact.includes(q)
      );
    }

    const enriched = pitches.map(p => {
      const vertical = db.findById('verticals', p.vertical_id);
      const counselor = db.findById('counselors', p.counselor_id);
      const counselorUser = counselor ? db.findById('users', counselor.user_id) : null;
      return {
        ...p,
        pitch_content: typeof p.pitch_content === 'string' ? JSON.parse(p.pitch_content) : p.pitch_content,
        vertical_name: vertical ? vertical.vertical_name : '',
        vertical_code: vertical ? vertical.vertical_code : '',
        counselor_name: counselorUser ? counselorUser.name : 'Academic Counselor'
      };
    });

    // Sort newest first
    enriched.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    res.json({
      total: enriched.length,
      pitches: enriched
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch pitches' });
  }
}

function getPitchById(req, res) {
  try {
    const { id } = req.params;
    const pitch = db.findById('pitches', id);
    if (!pitch) return res.status(404).json({ error: 'Pitch not found' });

    const vertical = db.findById('verticals', pitch.vertical_id);
    const toppers = db.find('vertical_toppers', t => t.vertical_id === pitch.vertical_id);
    const counselor = db.findById('counselors', pitch.counselor_id);
    const counselorUser = counselor ? db.findById('users', counselor.user_id) : null;
    const followUps = db.find('follow_ups', f => f.pitch_id === pitch.id);

    res.json({
      ...pitch,
      pitch_content: typeof pitch.pitch_content === 'string' ? JSON.parse(pitch.pitch_content) : pitch.pitch_content,
      vertical: vertical ? {
        ...vertical,
        primary_exams: typeof vertical.primary_exams === 'string' ? JSON.parse(vertical.primary_exams) : vertical.primary_exams,
        career_outcomes: typeof vertical.career_outcomes === 'string' ? JSON.parse(vertical.career_outcomes) : vertical.career_outcomes,
        usps: typeof vertical.usps === 'string' ? JSON.parse(vertical.usps) : vertical.usps
      } : null,
      toppers,
      counselor_name: counselorUser ? counselorUser.name : 'Academic Counselor',
      counselor_email: counselorUser ? counselorUser.email : '',
      counselor_phone: counselorUser ? counselorUser.phone : '',
      follow_ups: followUps
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch pitch' });
  }
}

function createPitch(req, res) {
  try {
    const data = req.body;
    if (!data.vertical_id || !data.student_name || !data.parent_name || !data.contact) {
      return res.status(400).json({ error: 'Vertical ID, Student Name, Parent Name, and Contact are required' });
    }

    // Determine counselor ID
    let counselorId = data.counselor_id;
    if (!counselorId && req.user) {
      const c = db.findOne('counselors', item => item.user_id === req.user.id);
      if (c) counselorId = c.id;
    }
    if (!counselorId) {
      counselorId = 'coun-rajesh'; // Default fallback
    }

    const vertical = db.findById('verticals', data.vertical_id);
    if (!vertical) return res.status(404).json({ error: 'Vertical not found' });

    const counselor = db.findById('counselors', counselorId);
    const counselorUser = counselor ? db.findById('users', counselor.user_id) : { name: 'Senior Academic Counselor' };
    const toppers = db.find('vertical_toppers', t => t.vertical_id === vertical.id);

    // If pitch content not supplied or partially supplied, generate standard sections
    let content = data.pitch_content;
    if (!content || typeof content !== 'object') {
      content = generatePitchSections({
        vertical,
        toppers,
        counselor: { name: counselorUser.name },
        studentName: data.student_name,
        parentName: data.parent_name,
        scholarshipPercent: Number(data.scholarship_percentage || 0),
        language: data.language || 'hinglish'
      });
    }

    const pitchId = `pitch-${Date.now()}`;
    const feeQuoted = Number(data.fee_quoted || vertical.base_fee);

    const createdPitch = db.insert('pitches', {
      id: pitchId,
      counselor_id: counselorId,
      vertical_id: data.vertical_id,
      lead_id: data.lead_id || null,
      student_name: data.student_name,
      parent_name: data.parent_name,
      contact: data.contact,
      email: data.email || null,
      current_grade: data.current_grade || 'Aspirant',
      language: data.language || 'hinglish',
      pitch_content: JSON.stringify(content),
      custom_notes: data.custom_notes || '',
      fee_quoted: feeQuoted,
      scholarship_percentage: Number(data.scholarship_percentage || 0),
      emi_selected: data.emi_selected || `${vertical.emi_months || 6} Months @ ₹${Math.round(feeQuoted / (vertical.emi_months || 6))}/mo`,
      status: data.status || 'Presented',
      follow_up_date: data.follow_up_date || new Date(Date.now() + 86400000 * 2).toISOString(),
      created_at: new Date().toISOString()
    });

    // Automatically create a follow up if date provided
    if (data.follow_up_date) {
      db.insert('follow_ups', {
        id: `fup-${Date.now()}`,
        pitch_id: pitchId,
        lead_id: data.lead_id || null,
        counselor_id: counselorId,
        follow_up_date: data.follow_up_date,
        notes: `Follow up with ${data.parent_name} regarding ${vertical.vertical_name} enrollment.`,
        next_action: 'Trial Class Verification Call',
        status: 'Pending'
      });
    }

    // If linked to lead, update lead status to Interested or Contacted
    if (data.lead_id) {
      db.update('leads', data.lead_id, {
        status: 'Interested',
        interested_vertical_id: data.vertical_id,
        notes: `Pitch presented by ${counselorUser.name} on ${new Date().toLocaleDateString()}`
      });
    }

    // Increment counselor handled metrics
    if (counselor) {
      db.update('counselors', counselor.id, {
        students_handled: (counselor.students_handled || 0) + 1
      });
    }

    res.status(201).json({
      message: 'Pitch created successfully',
      pitch: {
        ...createdPitch,
        pitch_content: content
      }
    });
  } catch (err) {
    console.error('Error creating pitch:', err);
    res.status(500).json({ error: 'Failed to create pitch' });
  }
}

function updatePitchStatus(req, res) {
  try {
    const { id } = req.params;
    const { status, custom_notes, follow_up_date } = req.body;

    const updates = {};
    if (status) updates.status = status;
    if (custom_notes) updates.custom_notes = custom_notes;
    if (follow_up_date) updates.follow_up_date = follow_up_date;

    const updated = db.update('pitches', id, updates);
    if (!updated) return res.status(404).json({ error: 'Pitch not found' });

    // If converted, increment counselor success stories
    if (status === 'Converted') {
      const counselor = db.findById('counselors', updated.counselor_id);
      if (counselor) {
        const stories = (counselor.success_stories || 0) + 1;
        const handled = Math.max(counselor.students_handled || 1, 1);
        const newRate = Number(((stories / handled) * 100).toFixed(1));
        db.update('counselors', counselor.id, {
          success_stories: stories,
          conversion_rate: Math.min(newRate, 95.0)
        });
      }
      if (updated.lead_id) {
        db.update('leads', updated.lead_id, { status: 'Enrolled' });
      }
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update pitch status' });
  }
}

function sharePitch(req, res) {
  try {
    const { id } = req.params;
    const { channel = 'whatsapp' } = req.body; // 'whatsapp' | 'email'

    const pitch = db.findById('pitches', id);
    if (!pitch) return res.status(404).json({ error: 'Pitch not found' });

    const vertical = db.findById('verticals', pitch.vertical_id);
    const content = typeof pitch.pitch_content === 'string' ? JSON.parse(pitch.pitch_content) : pitch.pitch_content;

    const messageText = `*PHYSICS WALLAH (PW) - ACADEMIC COUNSELING*\n\n` +
      `Dear ${pitch.parent_name} Ji,\n` +
      `Here is the personalized preparation plan for *${pitch.student_name}* for *${vertical ? vertical.vertical_name : 'the course'}*:\n\n` +
      `🎯 *Exam Overview:*\n${content.exam_overview}\n\n` +
      `🏆 *Recent Toppers:*\n${content.topper_story}\n\n` +
      `📈 *Success Rate:* ${content.success_rate}\n\n` +
      `💼 *Career Outcomes:*\n${content.career_outcome}\n\n` +
      `💳 *Fee & EMI Options:*\n${content.fees}\n\n` +
      `✨ *Why PW Institute:*\n${content.competition_edge}\n\n` +
      `📞 Free Trial Class Booking link: https://pw.institute/trial/${pitch.id}\n\n` +
      `Regards,\nAcademic Admissions Team`;

    const encodedText = encodeURIComponent(messageText);
    const cleanPhone = pitch.contact.replace(/[^\d]/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone.startsWith('91') ? cleanPhone : '91' + cleanPhone}?text=${encodedText}`;

    // Update pitch status
    db.update('pitches', id, { status: 'Sent_WhatsApp', shared_at: new Date().toISOString() });

    res.json({
      message: 'Share URL generated',
      channel,
      whatsappUrl,
      rawText: messageText
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate share payload' });
  }
}

module.exports = {
  getAllPitches,
  getPitchById,
  createPitch,
  updatePitchStatus,
  sharePitch
};
