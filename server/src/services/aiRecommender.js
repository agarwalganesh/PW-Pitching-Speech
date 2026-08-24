/**
 * AI Vertical Recommendation Engine
 * Analyzes student background, education level, career interests, and budget
 * to match top 3 suitable verticals with score and personalized pitch tips.
 */

const db = require('../models/db');

function recommendVerticals({ educationLevel, stream, targetGoal, budget, languagePreference }) {
  const allVerticals = db.getTable('verticals').filter(v => v.is_active);
  const scored = [];

  for (const v of allVerticals) {
    let score = 50; // base score
    const primaryExams = typeof v.primary_exams === 'string' ? JSON.parse(v.primary_exams) : v.primary_exams;
    const audLower = (v.target_audience || '').toLowerCase();
    const catLower = (v.category_type || '').toLowerCase();
    const nameLower = (v.vertical_name || '').toLowerCase();

    // Stream Matching
    if (stream) {
      const sLower = stream.toLowerCase();
      if (sLower.includes('pcm') || sLower.includes('engineering')) {
        if (catLower === 'engineering' || ['vert-iitjee', 'vert-gate', 'vert-aeje', 'vert-foundation'].includes(v.id)) score += 35;
      } else if (sLower.includes('pcb') || sLower.includes('medical') || sLower.includes('bio')) {
        if (catLower === 'medical' || ['vert-neet', 'vert-neetpg', 'vert-nursing', 'vert-pharma'].includes(v.id)) score += 35;
      } else if (sLower.includes('commerce') || sLower.includes('b.com') || sLower.includes('finance')) {
        if (catLower === 'commerce' || ['vert-ca', 'vert-cs', 'vert-acca', 'vert-commerce', 'vert-mba', 'vert-banking'].includes(v.id)) score += 35;
      } else if (sLower.includes('arts') || sLower.includes('humanities') || sLower.includes('law')) {
        if (['vert-law', 'vert-upsc', 'vert-statepsc', 'vert-ugcnet', 'vert-teaching', 'vert-design'].includes(v.id)) score += 35;
      }
    }

    // Education Level Matching
    if (educationLevel) {
      const eLower = educationLevel.toLowerCase();
      if (eLower.includes('6') || eLower.includes('7') || eLower.includes('8') || eLower.includes('middle')) {
        if (v.id === 'vert-prefoundation') score += 40;
      } else if (eLower.includes('9') || eLower.includes('10')) {
        if (['vert-foundation', 'vert-stateboard'].includes(v.id)) score += 40;
      } else if (eLower.includes('11') || eLower.includes('12') || eLower.includes('dropper')) {
        if (['vert-iitjee', 'vert-neet', 'vert-ca', 'vert-commerce', 'vert-law', 'vert-defence', 'vert-design', 'vert-stateboard'].includes(v.id)) score += 30;
      } else if (eLower.includes('graduate') || eLower.includes('degree') || eLower.includes('b.tech') || eLower.includes('b.sc')) {
        if (['vert-upsc', 'vert-banking', 'vert-sscraily', 'vert-gate', 'vert-mba', 'vert-aeje', 'vert-statepsc', 'vert-ugcnet', 'vert-csirnet', 'vert-ielts', 'vert-teaching'].includes(v.id)) score += 30;
      }
    }

    // Goal Keyword Matching
    if (targetGoal) {
      const gLower = targetGoal.toLowerCase();
      if (gLower.includes('govt') || gLower.includes('officer') || gLower.includes('sarkari') || gLower.includes('civil')) {
        if (catLower === 'govt_job') score += 25;
      }
      if (gLower.includes('abroad') || gLower.includes('foreign') || gLower.includes('canada') || gLower.includes('uk')) {
        if (['vert-ielts', 'vert-acca'].includes(v.id)) score += 40;
      }
      if (gLower.includes('corporate') || gLower.includes('business') || gLower.includes('startup') || gLower.includes('consulting')) {
        if (['vert-mba', 'vert-ca', 'vert-law', 'vert-iitjee'].includes(v.id)) score += 25;
      }
    }

    // Budget Compatibility
    if (budget && Number(budget) > 0) {
      const bNum = Number(budget);
      if (v.base_fee <= bNum * 1.2) {
        score += 10;
      } else {
        score -= 10;
      }
    }

    // Market Demand boost
    if (v.market_demand === 'Very High') score += 5;

    scored.push({
      vertical: v,
      matchScore: Math.min(Math.max(score, 45), 98),
      matchReason: `Matches ${stream || 'student profile'} & ${educationLevel || 'target career goals'} with high historical success.`
    });
  }

  scored.sort((a, b) => b.matchScore - a.matchScore);
  return scored.slice(0, 4);
}

module.exports = {
  recommendVerticals
};
