const db = require('../models/db');

function getAllLeads(req, res) {
  try {
    const { status, vertical_id, counselor_id, search } = req.query;
    let leads = db.getTable('leads');

    if (status && status !== 'all') {
      leads = leads.filter(l => l.status.toLowerCase() === status.toLowerCase());
    }

    if (vertical_id && vertical_id !== 'all') {
      leads = leads.filter(l => l.interested_vertical_id === vertical_id);
    }

    if (counselor_id && counselor_id !== 'all') {
      leads = leads.filter(l => l.assigned_counselor_id === counselor_id);
    }

    if (search) {
      const q = search.toLowerCase();
      leads = leads.filter(l =>
        l.student_name.toLowerCase().includes(q) ||
        l.parent_name.toLowerCase().includes(q) ||
        l.phone.includes(q) ||
        (l.city && l.city.toLowerCase().includes(q))
      );
    }

    const enriched = leads.map(l => {
      const vertical = db.findById('verticals', l.interested_vertical_id);
      const counselor = db.findById('counselors', l.assigned_counselor_id);
      const counselorUser = counselor ? db.findById('users', counselor.user_id) : null;
      const pitches = db.find('pitches', p => p.lead_id === l.id);
      const followUps = db.find('follow_ups', f => f.lead_id === l.id);

      return {
        ...l,
        vertical_name: vertical ? vertical.vertical_name : 'Undecided',
        counselor_name: counselorUser ? counselorUser.name : 'Unassigned',
        pitches_count: pitches.length,
        follow_ups_count: followUps.length,
        last_pitch: pitches.length > 0 ? pitches[pitches.length - 1] : null
      };
    });

    // Sort newest first
    enriched.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    res.json({
      total: enriched.length,
      leads: enriched
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch leads' });
  }
}

function getLeadById(req, res) {
  try {
    const { id } = req.params;
    const lead = db.findById('leads', id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });

    const vertical = db.findById('verticals', lead.interested_vertical_id);
    const counselor = db.findById('counselors', lead.assigned_counselor_id);
    const counselorUser = counselor ? db.findById('users', counselor.user_id) : null;
    const pitches = db.find('pitches', p => p.lead_id === lead.id);
    const followUps = db.find('follow_ups', f => f.lead_id === lead.id);

    res.json({
      ...lead,
      vertical,
      counselor_name: counselorUser ? counselorUser.name : 'Unassigned',
      pitches: pitches.map(p => ({
        ...p,
        pitch_content: typeof p.pitch_content === 'string' ? JSON.parse(p.pitch_content) : p.pitch_content
      })),
      follow_ups: followUps
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch lead' });
  }
}

function createLead(req, res) {
  try {
    const data = req.body;
    if (!data.student_name || !data.parent_name || !data.phone) {
      return res.status(400).json({ error: 'Student name, parent name, and phone are required' });
    }

    const created = db.insert('leads', {
      id: `lead-${Date.now()}`,
      student_name: data.student_name,
      parent_name: data.parent_name,
      phone: data.phone,
      email: data.email || null,
      current_grade: data.current_grade || 'Class 11/12/Grad',
      school_college: data.school_college || '',
      city: data.city || 'India',
      interested_vertical_id: data.interested_vertical_id || null,
      source: data.source || 'Direct Inquiry',
      status: data.status || 'New',
      assigned_counselor_id: data.assigned_counselor_id || 'coun-rajesh',
      estimated_budget: Number(data.estimated_budget || 0),
      notes: data.notes || '',
      created_at: new Date().toISOString()
    });

    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create lead' });
  }
}

function updateLead(req, res) {
  try {
    const { id } = req.params;
    const updated = db.update('leads', id, req.body);
    if (!updated) return res.status(404).json({ error: 'Lead not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update lead' });
  }
}

function deleteLead(req, res) {
  try {
    const { id } = req.params;
    const deleted = db.delete('leads', id);
    if (!deleted) return res.status(404).json({ error: 'Lead not found' });
    res.json({ message: 'Lead deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete lead' });
  }
}

module.exports = {
  getAllLeads,
  getLeadById,
  createLead,
  updateLead,
  deleteLead
};
