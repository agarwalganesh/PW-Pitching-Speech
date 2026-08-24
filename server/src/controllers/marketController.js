const db = require('../models/db');

function getCompetitors(req, res) {
  try {
    const { vertical_id } = req.query;
    let comps = db.getTable('competitors');

    if (vertical_id && vertical_id !== 'all') {
      comps = comps.filter(c => c.vertical_id === vertical_id);
    }

    const enriched = comps.map(c => {
      const vertical = db.findById('verticals', c.vertical_id);
      return {
        ...c,
        vertical_name: vertical ? vertical.vertical_name : '',
        weak_points: typeof c.weak_points === 'string' ? JSON.parse(c.weak_points) : c.weak_points,
        strengths: typeof c.strengths === 'string' ? JSON.parse(c.strengths) : c.strengths
      };
    });

    res.json(enriched);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch competitors' });
  }
}

function getMarketAnalysis(req, res) {
  try {
    const { vertical_id } = req.query;
    let markets = db.getTable('market_analysis');

    if (vertical_id && vertical_id !== 'all') {
      markets = markets.filter(m => m.vertical_id === vertical_id);
    }

    const enriched = markets.map(m => {
      const vertical = db.findById('verticals', m.vertical_id);
      return {
        ...m,
        vertical_name: vertical ? vertical.vertical_name : '',
        swot_strengths: typeof m.swot_strengths === 'string' ? JSON.parse(m.swot_strengths) : m.swot_strengths,
        swot_weaknesses: typeof m.swot_weaknesses === 'string' ? JSON.parse(m.swot_weaknesses) : m.swot_weaknesses,
        swot_opportunities: typeof m.swot_opportunities === 'string' ? JSON.parse(m.swot_opportunities) : m.swot_opportunities,
        swot_threats: typeof m.swot_threats === 'string' ? JSON.parse(m.swot_threats) : m.swot_threats
      };
    });

    res.json(enriched);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch market analysis' });
  }
}

module.exports = {
  getCompetitors,
  getMarketAnalysis
};
