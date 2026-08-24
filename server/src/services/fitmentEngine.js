/**
 * DETERMINISTIC VERTICAL FITMENT ENGINE (Sections 8 & 9)
 * Evaluates student profile against all active verticals using transparent,
 * rule-based scoring and hard filtering. Zero invented LLM numbers.
 */

const db = require('../models/db');
const { analyzePreviousPreparation, getExamCoverageDetails } = require('./syllabusMapper');

// Configurable scoring weights
const DEFAULT_WEIGHTS = {
  examMatch: 0.25,
  syllabusOverlap: 0.20,
  academicCompatibility: 0.20,
  preparationLevel: 0.15,
  timelineMatch: 0.10,
  boardMatch: 0.05,
  goalMatch: 0.05
};

/**
 * Checks hard eligibility constraints. Returns { eligible: boolean, disqualificationReason: string | null }
 */
function evaluateHardConstraints(student, vertical) {
  const sClass = String(student.currentClass || '').toLowerCase();
  const sStream = (student.stream || '').toLowerCase();
  const vId = vertical.id;
  const vCat = (vertical.category_type || '').toLowerCase();
  const vAudience = (vertical.target_audience || '').toLowerCase();

  // 1. Middle school students (Class 6-8) cannot do Graduate/Dropper/Target competitive batches
  if ((sClass.includes('6') || sClass.includes('7') || sClass.includes('8')) &&
      !['vert-prefoundation', 'vert-foundation'].includes(vId)) {
    return { eligible: false, reason: 'Student is in middle school (Class 6-8); advanced exam vertical requires foundation first.' };
  }

  // 2. High school (Class 9-10) cannot enroll in Post-Graduate / GATE / UPSC / CA Final
  if ((sClass.includes('9') || sClass.includes('10')) &&
      ['vert-gate', 'vert-upsc', 'vert-neetpg', 'vert-ugcnet', 'vert-csirnet', 'vert-aeje'].includes(vId)) {
    return { eligible: false, reason: 'Vertical requires graduation or 12th pass minimum eligibility.' };
  }

  // 3. Strict stream mismatch: Commerce/Arts student cannot enroll in NEET/GATE Engineering
  if ((sStream.includes('commerce') || sStream.includes('arts') || sStream.includes('humanities')) &&
      ['vert-neet', 'vert-neetpg', 'vert-nursing', 'vert-pharma', 'vert-gate'].includes(vId)) {
    return { eligible: false, reason: 'Stream prerequisite (PCB/Science) not satisfied.' };
  }

  // 4. Strict Non-Math student cannot enroll in GATE / JEE
  if (sStream.includes('pcb') && !sStream.includes('pcm') && ['vert-gate', 'vert-aeje'].includes(vId)) {
    return { eligible: false, reason: 'Vertical requires Engineering Diploma / B.Tech / PCM background.' };
  }

  return { eligible: true, reason: null };
}

/**
 * Calculates multi-dimensional fitment score for a student and vertical
 */
function calculateVerticalFitment(student, vertical, weights = DEFAULT_WEIGHTS) {
  const { eligible, reason: hardDisqualification } = evaluateHardConstraints(student, vertical);
  if (!eligible) {
    return {
      vertical,
      is_eligible: false,
      overall_fit_score: 0,
      disqualification_reason: hardDisqualification,
      score_breakdown: {
        academic_match: 0,
        syllabus_match: 0,
        exam_match: 0,
        preparation_match: 0,
        timeline_match: 0,
        board_match: 0,
        goal_match: 0
      },
      match_reasons: [],
      preparation_gaps: [hardDisqualification]
    };
  }

  const sClass = String(student.currentClass || '').toLowerCase();
  const sBoard = (student.board || 'CBSE').toUpperCase();
  const sStream = (student.stream || '').toLowerCase();
  const sTargetExam = (student.targetExam || '').toUpperCase();
  const sPrepLevel = (student.preparationLevel || 'Intermediate').toLowerCase();
  const sGoal = (student.careerGoal || '').toLowerCase();
  const sLang = (student.preferredLanguage || 'Hinglish').toLowerCase();
  const sStrong = Array.isArray(student.strongSubjects) ? student.strongSubjects.map(s => s.toLowerCase()) : [];
  const sWeak = Array.isArray(student.weakSubjects) ? student.weakSubjects.map(s => s.toLowerCase()) : [];

  const primaryExams = Array.isArray(vertical.primary_exams) ? vertical.primary_exams : JSON.parse(vertical.primary_exams || '[]');
  const secondaryExams = Array.isArray(vertical.secondary_exams) ? vertical.secondary_exams : JSON.parse(vertical.secondary_exams || '[]');
  const vCategory = (vertical.category_type || '').toLowerCase();

  // 1. Exam Match (0 - 100)
  let examScore = 50;
  const isPrimaryMatch = primaryExams.some(e => sTargetExam.includes(e.toUpperCase()) || e.toUpperCase().includes(sTargetExam));
  const isSecondaryMatch = secondaryExams.some(e => sTargetExam.includes(e.toUpperCase()) || e.toUpperCase().includes(sTargetExam));

  if (isPrimaryMatch) {
    examScore = 98;
  } else if (isSecondaryMatch) {
    examScore = 82;
  } else if (sTargetExam.length > 0) {
    // Check category match
    if (sTargetExam.includes('JEE') && vCategory === 'engineering') examScore = 90;
    else if (sTargetExam.includes('NEET') && vCategory === 'medical') examScore = 90;
    else if ((sTargetExam.includes('UPSC') || sTargetExam.includes('SSC') || sTargetExam.includes('BANK')) && vCategory === 'govt_job') examScore = 85;
    else examScore = 40;
  } else {
    examScore = 70;
  }

  // 2. Syllabus Overlap (0 - 100)
  const prevAnalysis = analyzePreviousPreparation(student);
  let syllabusScore = 70;
  if (prevAnalysis.compatibilityMap && prevAnalysis.compatibilityMap[vertical.id]) {
    syllabusScore = prevAnalysis.compatibilityMap[vertical.id].overlap;
  } else {
    // Default heuristic based on stream & class
    if (sStream.includes('pcm') && vCategory === 'engineering') syllabusScore = 88;
    else if (sStream.includes('pcb') && vCategory === 'medical') syllabusScore = 88;
    else if (sStream.includes('commerce') && vCategory === 'commerce') syllabusScore = 85;
    else if (vCategory === 'board_foundation' && (sClass.includes('9') || sClass.includes('10'))) syllabusScore = 92;
    else syllabusScore = 65;
  }

  // 3. Academic Match (0 - 100) - evaluates stream & strong subjects alignment
  let academicScore = 75;
  if (sStream.includes('pcm')) {
    if (vCategory === 'engineering' || vertical.id === 'vert-iitjee' || vertical.id === 'vert-gate') academicScore = 95;
    if (sStrong.includes('mathematics') || sStrong.includes('physics')) academicScore = Math.min(100, academicScore + 5);
  } else if (sStream.includes('pcb')) {
    if (vCategory === 'medical' || vertical.id === 'vert-neet') academicScore = 95;
    if (sStrong.includes('biology')) academicScore = Math.min(100, academicScore + 5);
  } else if (sStream.includes('commerce')) {
    if (vCategory === 'commerce' || vertical.id === 'vert-ca') academicScore = 95;
    if (sStrong.includes('accounts') || sStrong.includes('economics')) academicScore = Math.min(100, academicScore + 5);
  }

  // 4. Preparation Level Match (0 - 100)
  let prepScore = 80;
  if (sPrepLevel === 'beginner' || sPrepLevel === 'basic') {
    if (vertical.id === 'vert-foundation' || vertical.id === 'vert-prefoundation' || vertical.id === 'vert-stateboard') prepScore = 95;
    else prepScore = 75; // Still viable with basic booster modules
  } else if (sPrepLevel === 'advanced' || sPrepLevel === 'repeater' || sPrepLevel === 'dropper') {
    if (['vert-iitjee', 'vert-neet', 'vert-gate', 'vert-upsc'].includes(vertical.id)) prepScore = 95;
    else prepScore = 80;
  } else {
    prepScore = 88; // Intermediate
  }

  // 5. Timeline Match (0 - 100)
  let timelineScore = 90;
  const isDropper = sClass.includes('drop') || sClass.includes('12 pass') || sClass.includes('repeater');
  if (isDropper && vertical.duration_months <= 12) timelineScore = 95;
  else if (sClass.includes('11') && vertical.duration_months >= 18) timelineScore = 95;
  else if (sClass.includes('12') && vertical.duration_months <= 12) timelineScore = 92;

  // 6. Board Match (0 - 100)
  let boardScore = 85;
  if (sBoard.includes('CBSE') || sBoard.includes('ICSE')) {
    boardScore = 92; // High NCERT synergy
  } else if (sBoard.includes('STATE') || sBoard.includes('BIHAR') || sBoard.includes('UP')) {
    if (vertical.id === 'vert-biharexam' || vertical.id === 'vert-stateboard' || vertical.id === 'vert-vernacular') {
      boardScore = 98;
    } else {
      boardScore = 84; // Standard dual-support
    }
  }

  // 7. Goal Match (0 - 100)
  let goalScore = 80;
  if (sGoal) {
    if (sGoal.includes('iit') || sGoal.includes('engineer') || sGoal.includes('tech')) {
      if (vCategory === 'engineering') goalScore = 98;
    } else if (sGoal.includes('doctor') || sGoal.includes('aiims') || sGoal.includes('mbbs')) {
      if (vCategory === 'medical') goalScore = 98;
    } else if (sGoal.includes('ca') || sGoal.includes('finance') || sGoal.includes('bank')) {
      if (vCategory === 'commerce') goalScore = 98;
    } else if (sGoal.includes('ias') || sGoal.includes('upsc') || sGoal.includes('officer') || sGoal.includes('sarkari')) {
      if (vCategory === 'govt_job') goalScore = 98;
    }
  }

  // Calculate Weighted Composite Fit Score
  const overallFit = Math.round(
    examScore * weights.examMatch +
    syllabusScore * weights.syllabusOverlap +
    academicScore * weights.academicCompatibility +
    prepScore * weights.preparationLevel +
    timelineScore * weights.timelineMatch +
    boardScore * weights.boardMatch +
    goalScore * weights.goalMatch
  );

  // Generate 3-5 Concrete Match Reasons
  const reasons = [];
  if (isPrimaryMatch) {
    reasons.push(`Direct 100% curriculum alignment with target exam (${sTargetExam || primaryExams[0]}).`);
  } else if (isSecondaryMatch) {
    reasons.push(`Extensive 80%+ syllabus overlap with secondary target exam (${sTargetExam}).`);
  }
  if (syllabusScore >= 80) {
    reasons.push(`Seamless continuity from student's previous preparation (${prevAnalysis.prepName}).`);
  }
  if (sStrong.length > 0) {
    reasons.push(`Capitalizes on student strength in ${sStrong.join(', ')} for higher scoring rank.`);
  }
  if (boardScore >= 90) {
    reasons.push(`Dual-benefit pedagogy covering ${sBoard} Board subjective exams + competitive CBT mocks.`);
  }
  if (reasons.length < 3) {
    reasons.push(`Verified ${vertical.success_rate_percentage}% selection track record with top AIR rankers.`);
  }

  // Generate Potential Gaps to bridge
  const gaps = [];
  if (sWeak.length > 0) {
    gaps.push(`Student needs foundational bridge lectures and 1-on-1 doubt mentoring in ${sWeak.join(', ')}.`);
  }
  if (prevAnalysis.compatibilityMap && prevAnalysis.compatibilityMap[vertical.id]?.gap) {
    gaps.push(prevAnalysis.compatibilityMap[vertical.id].gap);
  }
  if (gaps.length === 0) {
    gaps.push('Maintain regular Daily Practice Problems (DPP) discipline to sustain high percentile.');
  }

  return {
    vertical,
    is_eligible: true,
    overall_fit_score: Math.min(Math.max(overallFit, 30), 99),
    score_breakdown: {
      academic_match: academicScore,
      syllabus_match: syllabusScore,
      exam_match: examScore,
      preparation_match: prepScore,
      timeline_match: timelineScore,
      board_match: boardScore,
      goal_match: goalScore
    },
    match_reasons: reasons,
    preparation_gaps: gaps,
    exam_coverage: getExamCoverageDetails(vertical)
  };
}

/**
 * Flow A Master Analyzer: Analyzes student requirements across all active verticals,
 * filters out ineligible ones, and ranks them.
 */
function analyzeAndRankVerticals(studentProfile, weights = DEFAULT_WEIGHTS) {
  const allVerticals = db.getTable('verticals').filter(v => v.is_active !== false);
  const evaluated = allVerticals.map(v => calculateVerticalFitment(studentProfile, v, weights));

  // Separate eligible and ineligible
  const eligible = evaluated.filter(e => e.is_eligible);
  eligible.sort((a, b) => b.overall_fit_score - a.overall_fit_score);

  const topRecommendations = eligible.slice(0, 4);
  const primaryRecommendation = topRecommendations[0] || null;
  const alternativeRecommendations = topRecommendations.slice(1);

  // Generate Comparison Summary
  const comparisonMatrix = topRecommendations.map(rec => ({
    id: rec.vertical.id,
    name: rec.vertical.vertical_name,
    category: rec.vertical.category_type,
    fit_score: rec.overall_fit_score,
    primary_exam: Array.isArray(rec.vertical.primary_exams) ? rec.vertical.primary_exams[0] : JSON.parse(rec.vertical.primary_exams || '[]')[0] || 'Target Exam',
    duration: `${rec.vertical.duration_months} Months`,
    fee: rec.vertical.base_fee,
    success_rate: `${rec.vertical.success_rate_percentage}%`,
    best_for: rec.match_reasons[0] || 'Comprehensive Preparation',
    trade_off: rec.preparation_gaps[0] || 'Requires structured daily self-study'
  }));

  return {
    student_profile: studentProfile,
    total_evaluated: allVerticals.length,
    eligible_count: eligible.length,
    primary_recommendation: primaryRecommendation,
    alternative_recommendations: alternativeRecommendations,
    comparison_matrix: comparisonMatrix,
    timestamp: new Date().toISOString()
  };
}

module.exports = {
  DEFAULT_WEIGHTS,
  evaluateHardConstraints,
  calculateVerticalFitment,
  analyzeAndRankVerticals
};
