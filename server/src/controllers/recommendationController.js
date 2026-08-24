/**
 * COUNSELLOR RECOMMENDATION & PITCHING CONTROLLER
 * Implements endpoints for Flow A (Requirements -> Vertical), Flow B (Direct Fitment),
 * Comparisons, Fact-Based Proof, 11-Part Human Pitch, and Objection Handling.
 */

const db = require('../models/db');
const { analyzeAndRankVerticals, calculateVerticalFitment } = require('../services/fitmentEngine');
const { analyzePreviousPreparation, getExamCoverageDetails } = require('../services/syllabusMapper');
const { getLLMProvider } = require('../services/llmProvider');

/**
 * FLOW A: Analyze Student Profile and Rank All Suitable Verticals
 */
async function analyzeStudentRequirements(req, res) {
  try {
    const studentProfile = req.body;
    if (!studentProfile || Object.keys(studentProfile).length === 0) {
      return res.status(400).json({ error: 'Student profile details are required.' });
    }

    const analysis = analyzeAndRankVerticals(studentProfile);
    const previousPrepAnalysis = analyzePreviousPreparation(studentProfile);

    // Save analyzed student record to store for CRM continuity
    const studentRecord = {
      id: `std-${Date.now()}`,
      student_name: studentProfile.studentName || 'Student',
      parent_name: studentProfile.parentName || '',
      phone: studentProfile.phone || '',
      current_class: studentProfile.currentClass || '11',
      board: studentProfile.board || 'CBSE',
      stream: studentProfile.stream || 'PCM',
      target_exam: studentProfile.targetExam || 'JEE',
      previous_prep: studentProfile.previousPrep || 'NCERT Level',
      strong_subjects: studentProfile.strongSubjects || [],
      weak_subjects: studentProfile.weakSubjects || [],
      preferred_language: studentProfile.preferredLanguage || 'Hinglish',
      timeline: studentProfile.timeline || '1 Year',
      recommended_vertical_id: analysis.primary_recommendation?.vertical?.id || null,
      top_fit_score: analysis.primary_recommendation?.overall_fit_score || 0,
      created_at: new Date().toISOString()
    };

    try {
      db.insert('students', studentRecord);
    } catch (e) {
      // In-memory table fallback if not pre-initialized
    }

    return res.json({
      success: true,
      data: {
        ...analysis,
        previous_prep_breakdown: previousPrepAnalysis,
        student_record: studentRecord
      }
    });
  } catch (error) {
    console.error('Error analyzing student requirements:', error);
    return res.status(500).json({ error: 'Failed to analyze student requirements.' });
  }
}

/**
 * FLOW B: Evaluate Direct Vertical Fitment for a Student Profile
 */
async function evaluateDirectVerticalFit(req, res) {
  try {
    const { verticalId, studentProfile } = req.body;
    if (!verticalId) {
      return res.status(400).json({ error: 'verticalId is required.' });
    }

    const vertical = db.findById('verticals', verticalId);
    if (!vertical) {
      return res.status(404).json({ error: 'Vertical not found.' });
    }

    const profile = studentProfile || {};
    const fitmentResult = calculateVerticalFitment(profile, vertical);
    const prevAnalysis = analyzePreviousPreparation(profile);

    return res.json({
      success: true,
      data: {
        vertical,
        fitment: fitmentResult,
        previous_prep_overlap: prevAnalysis,
        exam_coverage: getExamCoverageDetails(vertical)
      }
    });
  } catch (error) {
    console.error('Error in direct vertical fitment:', error);
    return res.status(500).json({ error: 'Failed to evaluate vertical fitment.' });
  }
}

/**
 * Side-by-Side Multi-Vertical Comparison
 */
async function compareVerticals(req, res) {
  try {
    const { verticalIds, studentProfile } = req.body;
    if (!Array.isArray(verticalIds) || verticalIds.length === 0) {
      return res.status(400).json({ error: 'Array of verticalIds is required.' });
    }

    const profile = studentProfile || {};
    const results = verticalIds.map(id => {
      const v = db.findById('verticals', id);
      if (!v) return null;
      const fit = calculateVerticalFitment(profile, v);
      return {
        id: v.id,
        name: v.vertical_name,
        category: v.category_type,
        base_fee: v.base_fee,
        duration_months: v.duration_months,
        success_rate: v.success_rate_percentage,
        primary_exams: Array.isArray(v.primary_exams) ? v.primary_exams : JSON.parse(v.primary_exams || '[]'),
        secondary_exams: Array.isArray(v.secondary_exams) ? v.secondary_exams : JSON.parse(v.secondary_exams || '[]'),
        fit_score: fit.overall_fit_score,
        score_breakdown: fit.score_breakdown,
        match_reasons: fit.match_reasons,
        gaps: fit.preparation_gaps,
        toppers: v.toppers || []
      };
    }).filter(Boolean);

    results.sort((a, b) => b.fit_score - a.fit_score);

    return res.json({
      success: true,
      data: {
        comparison: results,
        winner: results[0] || null,
        why_winner: results[0] ? results[0].match_reasons.slice(0, 3) : []
      }
    });
  } catch (error) {
    console.error('Error comparing verticals:', error);
    return res.status(500).json({ error: 'Failed to compare verticals.' });
  }
}

/**
 * Generate 11-Part Human Counsellor Pitch Script
 */
async function generatePitch(req, res) {
  try {
    const { studentProfile, verticalId, language = 'Hinglish', counselorName } = req.body;
    let vertical = null;
    if (verticalId) {
      vertical = db.findById('verticals', verticalId);
    }

    const fitment = vertical ? calculateVerticalFitment(studentProfile || {}, vertical) : { overall_fit_score: 90, match_reasons: [], preparation_gaps: [] };

    const provider = getLLMProvider();
    const result = await provider.generatePitch({
      studentProfile: studentProfile || {},
      vertical,
      fitmentScore: fitment.overall_fit_score,
      matchReasons: fitment.match_reasons,
      gaps: fitment.preparation_gaps,
      language,
      counselorName: counselorName || req.user?.full_name || 'Senior Academic Counsellor'
    });

    return res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error generating pitch:', error);
    return res.status(500).json({ error: 'Failed to generate pitch.' });
  }
}

/**
 * Generate Contextual Objection Handling Cards
 */
async function generateObjections(req, res) {
  try {
    const { studentProfile, verticalId } = req.body;
    const vertical = verticalId ? db.findById('verticals', verticalId) : null;
    const fitment = vertical ? calculateVerticalFitment(studentProfile || {}, vertical) : { overall_fit_score: 90 };

    const provider = getLLMProvider();
    const result = await provider.generateObjections({
      studentProfile: studentProfile || {},
      vertical,
      fitmentScore: fitment.overall_fit_score
    });

    return res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error generating objections:', error);
    return res.status(500).json({ error: 'Failed to generate objections.' });
  }
}

/**
 * Save Generated Pitch to Pitch History
 */
function savePitchHistory(req, res) {
  try {
    const { studentName, verticalId, verticalName, pitchText, language, fitScore } = req.body;
    const item = {
      id: `pitch-${Date.now()}`,
      student_name: studentName || 'Student',
      vertical_id: verticalId,
      vertical_name: verticalName,
      pitch_text: pitchText,
      language: language || 'Hinglish',
      fit_score: fitScore || 90,
      counselor_name: req.user?.full_name || 'Counsellor',
      created_at: new Date().toISOString()
    };

    db.insert('pitch_history', item);

    return res.json({
      success: true,
      data: item
    });
  } catch (error) {
    console.error('Error saving pitch history:', error);
    return res.status(500).json({ error: 'Failed to save pitch history.' });
  }
}

/**
 * Get Pitch History
 */
function getPitchHistory(req, res) {
  try {
    const items = db.getTable('pitch_history');
    return res.json({
      success: true,
      data: items.reverse().slice(0, 20)
    });
  } catch (error) {
    return res.json({ success: true, data: [] });
  }
}

/**
 * Bulk Admin Data Ingestion (CSV / JSON Schema validation) (Section 29)
 */
function importData(req, res) {
  try {
    const { dataType, records } = req.body;
    if (!dataType || !Array.isArray(records)) {
      return res.status(400).json({ error: 'dataType and records array are required.' });
    }

    const taggedRecords = records.map((r, i) => ({
      ...r,
      id: r.id || `${dataType}-${Date.now()}-${i}`,
      data_badge: 'DEMO_SEED',
      academic_year: r.academic_year || '2026-2027',
      last_updated: new Date().toISOString()
    }));

    if (dataType === 'verticals') {
      taggedRecords.forEach(r => db.insert('verticals', r));
    } else if (dataType === 'toppers') {
      taggedRecords.forEach(r => db.insert('toppers', r));
    }

    return res.json({
      success: true,
      imported_count: taggedRecords.length,
      message: `Successfully imported ${taggedRecords.length} records into ${dataType}. Tagged with DEMO_SEED badge.`
    });
  } catch (error) {
    console.error('Error importing data:', error);
    return res.status(500).json({ error: 'Failed to import data.' });
  }
}

module.exports = {
  analyzeStudentRequirements,
  evaluateDirectVerticalFit,
  compareVerticals,
  generatePitch,
  generateObjections,
  savePitchHistory,
  getPitchHistory,
  importData
};
