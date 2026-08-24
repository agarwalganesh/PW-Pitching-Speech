const db = require('../models/db');
const pwService = require('../services/pwService');

// 1. GET ALL PW BATCHES (with filtering & search)
function getAllPWBatches(req, res) {
  try {
    const { exam, target_class, search, min_fee, max_fee, is_active } = req.query;
    let batches = db.getTable('pw_batches') || [];

    if (is_active !== undefined) {
      batches = batches.filter(b => String(b.is_active) === String(is_active));
    }

    if (exam && exam !== 'all') {
      const qExam = exam.toLowerCase();
      batches = batches.filter(b => (b.target_exam || '').toLowerCase().includes(qExam));
    }

    if (target_class && target_class !== 'all') {
      const qClass = target_class.toLowerCase();
      batches = batches.filter(b => (b.target_class || '').toLowerCase().includes(qClass));
    }

    if (min_fee) {
      batches = batches.filter(b => b.discounted_fees >= parseFloat(min_fee));
    }

    if (max_fee) {
      batches = batches.filter(b => b.discounted_fees <= parseFloat(max_fee));
    }

    if (search) {
      const q = search.toLowerCase();
      batches = batches.filter(b =>
        (b.batch_name || '').toLowerCase().includes(q) ||
        (b.target_exam || '').toLowerCase().includes(q) ||
        (b.description || '').toLowerCase().includes(q)
      );
    }

    const parsed = batches.map(b => ({
      ...b,
      teacher_names: typeof b.teacher_names === 'string' ? JSON.parse(b.teacher_names || '[]') : (b.teacher_names || []),
      features: typeof b.features === 'string' ? JSON.parse(b.features || '[]') : (b.features || []),
      last_year_toppers: typeof b.last_year_toppers === 'string' ? JSON.parse(b.last_year_toppers || '[]') : (b.last_year_toppers || [])
    }));

    res.json({
      total: parsed.length,
      batches: parsed
    });
  } catch (err) {
    console.error('Error fetching PW batches:', err);
    res.status(500).json({ error: 'Failed to fetch PW batches' });
  }
}

// 2. GET SINGLE PW BATCH BY ID
function getPWBatchById(req, res) {
  try {
    const { id } = req.params;
    const batch = db.findById('pw_batches', id);
    if (!batch) {
      return res.status(404).json({ error: 'PW Batch not found' });
    }

    const subjects = db.findMany('pw_batch_subjects', s => s.batch_id === batch.batch_id) || [];
    const mapping = db.findOne('pw_competitor_mapping', m => m.pw_batch_id === batch.batch_id);
    const vertical = mapping ? db.findById('verticals', mapping.vertical_id) : (batch.vertical_id ? db.findById('verticals', batch.vertical_id) : null);

    const pitchTemplates = pwService.generatePWPitchTemplates({
      pwBatch: batch,
      instituteVertical: vertical,
      instituteFee: vertical ? vertical.base_fee : 35000,
      instituteScholarship: 30
    });

    res.json({
      ...batch,
      teacher_names: typeof batch.teacher_names === 'string' ? JSON.parse(batch.teacher_names || '[]') : (batch.teacher_names || []),
      features: typeof batch.features === 'string' ? JSON.parse(batch.features || '[]') : (batch.features || []),
      last_year_toppers: typeof batch.last_year_toppers === 'string' ? JSON.parse(batch.last_year_toppers || '[]') : (batch.last_year_toppers || []),
      subjects,
      institute_vertical: vertical,
      pitch_templates: pitchTemplates
    });
  } catch (err) {
    console.error('Error fetching PW batch detail:', err);
    res.status(500).json({ error: 'Failed to fetch PW batch detail' });
  }
}

// 3. CREATE PW BATCH (Admin only)
function createPWBatch(req, res) {
  try {
    const batch_id = req.body.batch_id || `pw-custom-${Date.now()}`;
    const newBatch = db.insert('pw_batches', {
      batch_id,
      ...req.body,
      is_active: 1,
      created_at: new Date().toISOString()
    });
    res.status(201).json({ message: 'PW batch added', batch: newBatch });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create PW batch' });
  }
}

// 4. UPDATE PW BATCH (Admin only)
function updatePWBatch(req, res) {
  try {
    const { id } = req.params;
    const updated = db.update('pw_batches', id, req.body);
    if (!updated) return res.status(404).json({ error: 'PW batch not found' });
    res.json({ message: 'PW batch updated', batch: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update PW batch' });
  }
}

// 5. DELETE PW BATCH (Admin only)
function deletePWBatch(req, res) {
  try {
    const { id } = req.params;
    const ok = db.remove('pw_batches', id);
    if (!ok) return res.status(404).json({ error: 'PW batch not found' });
    res.json({ message: 'PW batch deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete PW batch' });
  }
}

// 6. PW SCHOLARSHIP INFO & ELIGIBILITY
function getPWScholarshipInfo(req, res) {
  try {
    const tests = db.getTable('pw_scholarship_tests');
    res.json({
      test: tests[0] || {
        test_name: 'PWSAT (PW Scholarship Admission Test)',
        discount_range: '25%-75%',
        validity: '1 Year'
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get scholarship info' });
  }
}

function checkPWScholarshipEligibility(req, res) {
  try {
    const { original_fees, expected_score_percent } = req.body;
    const result = pwService.calculatePWScholarship(original_fees, expected_score_percent);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Failed to calculate scholarship' });
  }
}

// 7. PW COMPARISON ENDPOINTS
function getPWComparison(req, res) {
  try {
    const { vertical_id } = req.params;
    const vertical = db.findById('verticals', vertical_id);
    if (!vertical) return res.status(404).json({ error: 'Vertical not found' });

    // Find mapped PW batches
    const mappings = db.findMany('pw_competitor_mapping', m => m.vertical_id === vertical.id) || [];
    const pwBatches = mappings.map(m => db.findById('pw_batches', m.pw_batch_id)).filter(Boolean);

    // Fallback: match by target exam if not explicitly mapped
    let selectedPWBatch = pwBatches[0];
    if (!selectedPWBatch) {
      selectedPWBatch = db.findOne('pw_batches', b => b.vertical_id === vertical.id) || db.getTable('pw_batches')[0];
    }

    const advantage = pwService.calculateCompetitiveAdvantage(vertical.id, selectedPWBatch.batch_id);
    const pitchTemplates = pwService.generatePWPitchTemplates({
      pwBatch: selectedPWBatch,
      instituteVertical: vertical,
      instituteFee: vertical.base_fee
    });

    res.json({
      vertical,
      pw_batch: selectedPWBatch,
      competitive_advantage: advantage,
      pitch_templates: pitchTemplates
    });
  } catch (err) {
    console.error('Error fetching PW comparison:', err);
    res.status(500).json({ error: 'Failed to fetch comparison' });
  }
}

function calculateAdvantage(req, res) {
  try {
    const { vertical_id, pw_batch_id, our_custom_fee } = req.body;
    const result = pwService.calculateCompetitiveAdvantage(vertical_id, pw_batch_id, our_custom_fee);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Failed to calculate advantage' });
  }
}

// 8. PW RECOMMENDATION ENDPOINTS
function recommendBatch(req, res) {
  try {
    const { targetClass, stream, interest, exam, dropper, budget } = req.body;
    const result = pwService.recommendPWBatch({
      targetClass,
      stream,
      interest,
      exam,
      dropper,
      budget
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Failed to recommend PW batch' });
  }
}

function quickRecommend(req, res) {
  try {
    const { class: targetClass, stream, exam, dropper } = req.query;
    const result = pwService.recommendPWBatch({
      targetClass,
      stream,
      exam,
      dropper
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Failed to execute quick recommendation' });
  }
}

// 9. PW COMPETITIVE ANALYTICS (Section 9)
function getPWAnalytics(req, res) {
  try {
    const allPW = db.getTable('pw_batches') || [];
    const allVerticals = db.getTable('verticals') || [];

    const analytics = {
      market_share: {
        total_regional_students: 145000,
        pw_enrolled_estimate: 84000,
        our_institute_enrolled: 24500,
        other_offline_coaching: 36500,
        our_market_penetration_percent: 16.9
      },
      price_sensitivity_analysis: [
        { category: 'Fee < ₹5,000 (Mass Online)', pw_share: 78, our_share: 22 },
        { category: 'Fee ₹5,000 - ₹15,000 (Hybrid / Dedicated)', pw_share: 52, our_share: 48 },
        { category: 'Fee > ₹25,000 (Elite 1-on-1 Mentorship)', pw_share: 14, our_share: 86 }
      ],
      switching_factors: [
        { reason: 'Overcrowded Doubts in PW (500+ student classes)', percentage: 46 },
        { reason: 'Need for Personal IITian Faculty Attention', percentage: 28 },
        { reason: 'Physical OMR & Center Discipline', percentage: 18 },
        { reason: 'Other Factors', percentage: 8 }
      ],
      average_fee_comparison: {
        pw_average_fee: 5999,
        our_average_fee: 28500,
        legacy_allen_aakash_average_fee: 145000
      }
    };

    res.json(analytics);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch PW analytics' });
  }
}

module.exports = {
  getAllPWBatches,
  getPWBatchById,
  createPWBatch,
  updatePWBatch,
  deletePWBatch,
  getPWScholarshipInfo,
  checkPWScholarshipEligibility,
  getPWComparison,
  calculateAdvantage,
  recommendBatch,
  quickRecommend,
  getPWAnalytics
};
