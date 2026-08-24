const db = require('../models/db');
const { generatePitchSections } = require('../services/pitchGenerator');
const { recommendVerticals } = require('../services/aiRecommender');

function getAllVerticals(req, res) {
  try {
    const { category, search, department, sortBy, sortOrder = 'desc', activeOnly = 'false' } = req.query;
    let verticals = db.getTable('verticals') || [];

    if (activeOnly === 'true') {
      verticals = verticals.filter(v => v.is_active !== 0 && v.is_active !== false);
    }

    if (category && category !== 'all') {
      verticals = verticals.filter(v => (v.category_type || '').toLowerCase() === category.toLowerCase());
    }

    if (department && department !== 'all') {
      verticals = verticals.filter(v => {
        const deptIds = typeof v.department_ids === 'string' ? JSON.parse(v.department_ids || '[]') : (v.department_ids || []);
        return deptIds.includes(department);
      });
    }

    if (search) {
      const q = search.toLowerCase();
      verticals = verticals.filter(v => {
        const pExams = typeof v.primary_exams === 'string' ? v.primary_exams : JSON.stringify(v.primary_exams || []);
        return (
          (v.vertical_name || '').toLowerCase().includes(q) ||
          (v.vertical_code || '').toLowerCase().includes(q) ||
          pExams.toLowerCase().includes(q) ||
          (v.target_audience || '').toLowerCase().includes(q)
        );
      });
    }

    // Attach topper count, live batches, and department list
    const enriched = verticals.map(v => {
      const topperCount = (db.findMany('vertical_toppers', t => t.vertical_id === v.id) || []).length;
      const deptIds = typeof v.department_ids === 'string' ? JSON.parse(v.department_ids || '[]') : (v.department_ids || []);
      const departments = deptIds.map(dId => db.findById('departments', dId)).filter(Boolean);
      const liveBatches = typeof v.live_batches === 'string' ? JSON.parse(v.live_batches || '[]') : (v.live_batches || []);

      return {
        ...v,
        live_batches: liveBatches,
        primary_exams: typeof v.primary_exams === 'string' ? JSON.parse(v.primary_exams || '[]') : (v.primary_exams || []),
        secondary_exams: typeof v.secondary_exams === 'string' ? JSON.parse(v.secondary_exams || '[]') : (v.secondary_exams || []),
        career_outcomes: typeof v.career_outcomes === 'string' ? JSON.parse(v.career_outcomes || '[]') : (v.career_outcomes || []),
        usps: typeof v.usps === 'string' ? JSON.parse(v.usps || '[]') : (v.usps || []),
        department_ids: deptIds,
        departments,
        topper_count: topperCount
      };
    });

    // Sorting
    if (sortBy === 'success_rate') {
      enriched.sort((a, b) => sortOrder === 'asc' ? a.success_rate_percentage - b.success_rate_percentage : b.success_rate_percentage - a.success_rate_percentage);
    } else if (sortBy === 'fees') {
      enriched.sort((a, b) => sortOrder === 'asc' ? a.base_fee - b.base_fee : b.base_fee - a.base_fee);
    } else if (sortBy === 'demand') {
      const order = { 'Very High': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
      enriched.sort((a, b) => (order[b.market_demand] || 0) - (order[a.market_demand] || 0));
    } else {
      enriched.sort((a, b) => (a.vertical_name || '').localeCompare(b.vertical_name || ''));
    }

    res.json({
      total: enriched.length,
      verticals: enriched
    });
  } catch (err) {
    console.error('Error fetching verticals:', err);
    res.status(500).json({ error: 'Failed to fetch verticals' });
  }
}

function getVerticalById(req, res) {
  try {
    const { id } = req.params;
    const vertical = db.findOne('verticals', v => v.id === id || v.vertical_code === id);
    if (!vertical) {
      return res.status(404).json({ error: 'Vertical not found' });
    }

    const toppers = db.findMany('vertical_toppers', t => t.vertical_id === vertical.id) || [];
    const competitors = db.findMany('competitors', c => c.vertical_id === vertical.id) || [];
    const market = db.findOne('market_analysis', m => m.vertical_id === vertical.id);
    const deptIds = typeof vertical.department_ids === 'string' ? JSON.parse(vertical.department_ids || '[]') : (vertical.department_ids || []);
    const departments = deptIds.map(dId => db.findById('departments', dId)).filter(Boolean);
    const liveBatches = typeof vertical.live_batches === 'string' ? JSON.parse(vertical.live_batches || '[]') : (vertical.live_batches || []);

    res.json({
      ...vertical,
      live_batches: liveBatches,
      primary_exams: typeof vertical.primary_exams === 'string' ? JSON.parse(vertical.primary_exams || '[]') : (vertical.primary_exams || []),
      secondary_exams: typeof vertical.secondary_exams === 'string' ? JSON.parse(vertical.secondary_exams || '[]') : (vertical.secondary_exams || []),
      career_outcomes: typeof vertical.career_outcomes === 'string' ? JSON.parse(vertical.career_outcomes || '[]') : (vertical.career_outcomes || []),
      usps: typeof vertical.usps === 'string' ? JSON.parse(vertical.usps || '[]') : (vertical.usps || []),
      departments,
      toppers,
      competitors: competitors.map(c => ({
        ...c,
        weak_points: typeof c.weak_points === 'string' ? JSON.parse(c.weak_points || '[]') : (c.weak_points || []),
        strengths: typeof c.strengths === 'string' ? JSON.parse(c.strengths || '[]') : (c.strengths || [])
      })),
      market_analysis: market ? {
        ...market,
        swot_strengths: typeof market.swot_strengths === 'string' ? JSON.parse(market.swot_strengths || '[]') : (market.swot_strengths || []),
        swot_weaknesses: typeof market.swot_weaknesses === 'string' ? JSON.parse(market.swot_weaknesses || '[]') : (market.swot_weaknesses || []),
        swot_opportunities: typeof market.swot_opportunities === 'string' ? JSON.parse(market.swot_opportunities || '[]') : (market.swot_opportunities || []),
        swot_threats: typeof market.swot_threats === 'string' ? JSON.parse(market.swot_threats || '[]') : (market.swot_threats || [])
      } : null
    });
  } catch (err) {
    console.error('Error fetching vertical detail:', err);
    res.status(500).json({ error: 'Failed to fetch vertical detail' });
  }
}

function getVerticalPitchPreview(req, res) {
  try {
    const { id } = req.params;
    const { studentName, parentName, scholarshipPercent, language, counselorName } = req.query;

    const vertical = db.findOne('verticals', v => v.id === id || v.vertical_code === id);
    if (!vertical) {
      return res.status(404).json({ error: 'Vertical not found' });
    }

    const toppers = db.findMany('vertical_toppers', t => t.vertical_id === vertical.id) || [];
    const counselor = { name: counselorName || 'Senior Academic Counselor' };

    const sections = generatePitchSections({
      vertical,
      toppers,
      counselor,
      studentName,
      parentName,
      scholarshipPercent: parseFloat(scholarshipPercent) || 0,
      language: language || 'hinglish'
    });

    res.json({
      vertical_id: vertical.id,
      vertical_name: vertical.vertical_name,
      sections
    });
  } catch (err) {
    console.error('Error generating pitch preview:', err);
    res.status(500).json({ error: 'Failed to generate pitch preview' });
  }
}

function recommend(req, res) {
  try {
    const { stream, educationLevel, targetGoal, budget } = req.body;
    const allVerticals = db.getTable('verticals') || [];
    const recommendations = recommendVerticals({
      stream,
      educationLevel,
      targetGoal,
      budget,
      verticals: allVerticals
    });

    res.json({
      recommendations
    });
  } catch (err) {
    console.error('Error calculating recommendations:', err);
    res.status(500).json({ error: 'Failed to generate recommendations' });
  }
}

function createVertical(req, res) {
  try {
    const newV = db.insert('verticals', { id: `vert-${Date.now()}`, ...req.body });
    res.status(201).json({ message: 'Vertical created', vertical: newV });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create vertical' });
  }
}

function updateVertical(req, res) {
  try {
    const updated = db.update('verticals', req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Vertical not found' });
    res.json({ message: 'Vertical updated', vertical: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update vertical' });
  }
}

function deleteVertical(req, res) {
  try {
    const ok = db.remove('verticals', req.params.id);
    if (!ok) return res.status(404).json({ error: 'Vertical not found' });
    res.json({ message: 'Vertical deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete vertical' });
  }
}

module.exports = {
  getAllVerticals,
  getVerticalById,
  getVerticalPitchPreview,
  recommend,
  postRecommend: recommend,
  createVertical,
  updateVertical,
  deleteVertical
};
