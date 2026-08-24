/**
 * SYLLABUS & PREVIOUS PREPARATION MAPPER SERVICE
 * Maps student's previous study (NCERT, Foundation, Board, State syllabus) to target verticals.
 * Computes syllabus overlap, prerequisite continuity, and secondary exam coverage.
 */

// Knowledge base of syllabus modules for standard streams & previous backgrounds
const PREPARATION_MAPPINGS = {
  'ncert_10': {
    name: 'Class 10 NCERT / CBSE Science & Math',
    topics: ['Real Numbers', 'Polynomials', 'Triangles', 'Trigonometry', 'Light', 'Electricity', 'Chemical Reactions', 'Acids & Bases', 'Life Processes'],
    skills: ['Basic Algebra', 'Geometric Proofs', 'Fundamental Physics Concepts', 'Stoichiometry Basics'],
    compatibility: {
      'vert-foundation': { overlap: 90, gap: 'Olympiad/NTSE level deep application questions' },
      'vert-iitjee': { overlap: 45, gap: 'Calculus, 3D Vectors, Organic Mechanisms, Advanced Mechanics' },
      'vert-neet': { overlap: 50, gap: 'Human Physiology, Plant Botany, Detailed Organic Chemistry' },
      'vert-stateboard': { overlap: 85, gap: 'State-specific language and vernacular textbooks' },
      'vert-prefoundation': { overlap: 100, gap: 'None - Ready for advanced' }
    }
  },
  'jee_basic_11': {
    name: 'Class 11 CBSE + Basic JEE Concepts',
    topics: ['Kinematics', 'Laws of Motion', 'Thermodynamics', 'Atomic Structure', 'Periodic Table', 'Quadratic Equations', 'Straight Lines', 'Limits'],
    skills: ['Formula Application', 'Moderate Numericals', 'Basic Problem Solving'],
    compatibility: {
      'vert-iitjee': { overlap: 85, gap: 'Class 12 JEE Advanced multi-concept problem solving & speed tests' },
      'vert-aeje': { overlap: 70, gap: 'Technical Engineering Diploma core subjects' },
      'vert-gate': { overlap: 40, gap: 'Undergraduate core engineering domain subjects' },
      'vert-defence': { overlap: 80, gap: 'General Knowledge, English grammar, Physical & SSB prep' }
    }
  },
  'neet_basic_11': {
    name: 'Class 11 CBSE + Basic NEET Concepts',
    topics: ['Cell Biology', 'Plant Morphology', 'Animal Kingdom', 'Basic Organic', 'Work Energy', 'Chemical Bonding'],
    skills: ['NCERT Line-by-Line Retention', 'Diagram Identification', 'Basic Physics Numericals'],
    compatibility: {
      'vert-neet': { overlap: 85, gap: 'Class 12 Genetics, Biotechnology, High-speed 180-min mock drill' },
      'vert-nursing': { overlap: 88, gap: 'General Nursing aptitude and English proficiency' },
      'vert-pharma': { overlap: 82, gap: 'Pharmaceutical Chemistry focus' }
    }
  },
  'commerce_11_12': {
    name: 'Class 11/12 Commerce + NCERT Accounts & Economics',
    topics: ['Double Entry Bookkeeping', 'Microeconomics', 'Business Studies', 'Financial Markets', 'Partnership Accounts'],
    skills: ['Ledger Posting', 'Balance Sheet Reconciliation', 'Economic Graphs'],
    compatibility: {
      'vert-ca': { overlap: 80, gap: 'Business Law, Quantitative Aptitude, Logical Reasoning for CA Foundation' },
      'vert-cs': { overlap: 75, gap: 'Company Law basics and Jurisprudence' },
      'vert-acca': { overlap: 70, gap: 'International Financial Reporting Standards (IFRS)' },
      'vert-banking': { overlap: 65, gap: 'High-speed Quantitative Aptitude & Reasoning Puzzles' }
    }
  },
  'graduate_general': {
    name: 'Graduation (Any Stream: B.Tech / B.Sc / B.A / B.Com)',
    topics: ['Degree Syllabus', 'General Studies', 'Basic Aptitude'],
    skills: ['Analytical Thinking', 'Essay Writing', 'Reading Comprehension'],
    compatibility: {
      'vert-upsc': { overlap: 60, gap: 'Comprehensive GS Paper 1-4, CSAT, Essay, Optional Subject depth' },
      'vert-banking': { overlap: 75, gap: 'Speed calculation shortcuts, Banking Awareness, Data Interpretation' },
      'vert-sscraily': { overlap: 80, gap: 'Tier 1/2 Speed Maths, Advance Trigonometry, Static GK' },
      'vert-statepsc': { overlap: 65, gap: 'State-specific History, Geography, Culture, Polity' },
      'vert-mba': { overlap: 70, gap: 'CAT Verbal Ability, Reading Comprehension, High-difficulty DILR' }
    }
  }
};

/**
 * Maps previous preparation and analyzes overlap against candidate verticals
 */
function analyzePreviousPreparation(studentProfile) {
  const { currentClass, board, previousPrep, strongSubjects = [], weakSubjects = [], targetExam } = studentProfile;

  // Detect preparation key or fallback to dynamic heuristic
  let matchedKey = null;
  const prepLower = (previousPrep || '').toLowerCase();
  const classStr = String(currentClass || '').toLowerCase();

  if (prepLower.includes('jee') || (classStr.includes('11') && prepLower.includes('pcm'))) {
    matchedKey = 'jee_basic_11';
  } else if (prepLower.includes('neet') || (classStr.includes('11') && prepLower.includes('pcb'))) {
    matchedKey = 'neet_basic_11';
  } else if (prepLower.includes('commerce') || prepLower.includes('accounts')) {
    matchedKey = 'commerce_11_12';
  } else if (classStr.includes('10') || classStr.includes('9') || prepLower.includes('ncert 10') || prepLower.includes('class 10')) {
    matchedKey = 'ncert_10';
  } else if (classStr.includes('grad') || classStr.includes('b.tech') || classStr.includes('b.sc') || classStr.includes('passout') || classStr.includes('college')) {
    matchedKey = 'graduate_general';
  }

  const prepData = PREPARATION_MAPPINGS[matchedKey] || {
    name: previousPrep || 'Self-study / School Level Preparation',
    topics: ['Core School Fundamentals', 'Standard Board Syllabus'],
    skills: ['Fundamental Subject Understanding'],
    compatibility: {}
  };

  return {
    prepKey: matchedKey,
    prepName: prepData.name,
    masteredTopics: prepData.topics,
    existingSkills: prepData.skills,
    compatibilityMap: prepData.compatibility
  };
}

/**
 * Maps primary and secondary exams for a vertical with factual overlap explanations
 */
function getExamCoverageDetails(vertical) {
  if (!vertical) return [];
  const primary = Array.isArray(vertical.primary_exams) ? vertical.primary_exams : JSON.parse(vertical.primary_exams || '[]');
  const secondary = Array.isArray(vertical.secondary_exams) ? vertical.secondary_exams : JSON.parse(vertical.secondary_exams || '[]');

  const coverage = [];

  primary.forEach(exam => {
    coverage.push({
      examName: exam,
      coverageType: 'Primary (100% Core Target)',
      overlapPercentage: 100,
      whySupported: `Full syllabus, specialized test series, and dedicated revision modules are engineered directly for ${exam}.`,
      gapOrExtraRequired: 'None — batch syllabus is 100% aligned with the official exam pattern.'
    });
  });

  secondary.forEach(exam => {
    let overlap = 80;
    let explanation = `Covers 80%+ of ${exam} syllabus due to common core foundation subjects.`;
    let gap = `Student only needs 2-3 weeks of exam-specific mock papers or state-specific GK/syllabus add-ons.`;

    if (exam.toLowerCase().includes('board') || exam.toLowerCase().includes('cbse')) {
      overlap = 95;
      explanation = `NCERT line-by-line derivation and theory is integrated into classroom lectures.`;
      gap = `Practice descriptive step-by-step subjective answer writing for board exams.`;
    } else if (exam.toLowerCase().includes('state') || exam.toLowerCase().includes('bitsat') || exam.toLowerCase().includes('viteee')) {
      overlap = 88;
      explanation = `PCM/PCB foundation directly applies; questions test speed and accuracy.`;
      gap = `Practice high-speed English proficiency & aptitude sections.`;
    }

    coverage.push({
      examName: exam,
      coverageType: 'Secondary (80-95% Overlap)',
      overlapPercentage: overlap,
      whySupported: explanation,
      gapOrExtraRequired: gap
    });
  });

  return coverage;
}

module.exports = {
  PREPARATION_MAPPINGS,
  analyzePreviousPreparation,
  getExamCoverageDetails
};
