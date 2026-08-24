/**
 * PW BATCHES INTELLIGENCE SERVICE
 * Implements recommendation logic (Section 5), comparative pitches (Section 6),
 * scholarship calculator (Section 3), and competitive advantage analysis (Section 4).
 */

const db = require('../models/db');

/**
 * Section 5: Batch Recommendation Logic
 */
function recommendPWBatch({ targetClass, stream, interest, exam, dropper, budget }) {
  const normClass = (targetClass || '').toLowerCase();
  const normStream = (stream || '').toLowerCase();
  const normInterest = (interest || '').toLowerCase();
  const normExam = (exam || '').toUpperCase();
  const isDropper = dropper === true || dropper === 'yes' || dropper === 'true' || normClass.includes('drop');

  let recommendedBatchId = null;
  let reason = '';

  // Rule 1: 9th-10th & JEE/NEET
  if ((normClass.includes('9') || normClass.includes('10')) && (normInterest.includes('jee') || normInterest.includes('neet') || normExam.includes('JEE') || normExam.includes('NEET'))) {
    recommendedBatchId = 'pw-udaan-foundation';
    reason = 'Best for Class 9th-10th aiming for early JEE/NEET foundation with 98%+ Board scores.';
  }
  // Rule 2: 8th-10th & NTSE/Olympiad
  else if ((normClass.includes('8') || normClass.includes('9') || normClass.includes('10')) && (normInterest.includes('ntse') || normInterest.includes('olympiad'))) {
    recommendedBatchId = 'pw-pratham-foundation';
    reason = 'Specialized for Middle School Math/Science Olympiads and NTSE aptitude.';
  }
  // Rule 3: 11th & PCM
  else if (normClass.includes('11') && (normStream.includes('pcm') || normExam.includes('JEE'))) {
    recommendedBatchId = 'pw-arjuna-jee';
    reason = '2-Year integrated roadmap from Class 11th basics to JEE Advanced 2027.';
  }
  // Rule 4: 11th & PCB
  else if (normClass.includes('11') && (normStream.includes('pcb') || normExam.includes('NEET'))) {
    recommendedBatchId = 'pw-yugen-neet';
    reason = '2-Year foundation program for Class 11th medical aspirants targeting NEET 2027.';
  }
  // Rule 5: 12th & PCM & JEE
  else if (normClass.includes('12') && !isDropper && (normStream.includes('pcm') || normExam.includes('JEE'))) {
    recommendedBatchId = 'pw-lakshya-jee';
    reason = '1-Year intensive Class 12th Boards + JEE Main & Advanced 2026 course.';
  }
  // Rule 6: 12th & PCB & NEET
  else if (normClass.includes('12') && !isDropper && (normStream.includes('pcb') || normExam.includes('NEET'))) {
    recommendedBatchId = 'pw-lakshya-neet';
    reason = '1-Year Class 12th Boards + NEET UG 2026 complete medical syllabus coverage.';
  }
  // Rule 7: 12th Pass / Dropper
  else if (isDropper) {
    if (normExam.includes('JEE') || normStream.includes('pcm')) {
      recommendedBatchId = 'pw-lakshya-jee';
      reason = 'High-yield 1-year speed repeater course for JEE Main & Advanced.';
    } else {
      recommendedBatchId = 'pw-pathanjali-neet';
      reason = 'Dedicated high-intensity repeater course targeting 680+ in NEET UG.';
    }
  }
  // Rule 8: Graduate & GATE
  else if (normExam.includes('GATE') || normStream.includes('engineering') || normClass.includes('b.tech') || normClass.includes('graduate')) {
    if (normExam.includes('GATE')) {
      recommendedBatchId = 'pw-gate-batch';
      reason = 'Top recommended engineering batch for GATE & Maharatna PSU recruitment.';
    } else if (normExam.includes('UPSC')) {
      recommendedBatchId = 'pw-upsc-sampoorna';
      reason = 'Comprehensive UPSC CSE Prelims+Mains foundation by PW OnlyIAS.';
    } else if (normExam.includes('BANK')) {
      recommendedBatchId = 'pw-bank-foundation';
      reason = 'Speed Maths and reasoning puzzles for SBI/IBPS PO and Clerk.';
    } else if (normExam.includes('SSC')) {
      recommendedBatchId = 'pw-ssc-cgl';
      reason = 'Flagship SSC CGL Tier 1+2 selection batch for Central Ministries.';
    } else if (normExam.includes('CA')) {
      recommendedBatchId = 'pw-ca-foundation';
      reason = 'ICAI CA Foundation exam preparation.';
    } else if (normExam.includes('CUET')) {
      recommendedBatchId = 'pw-cuet-ug';
      reason = 'CUET domain + general test preparation.';
    } else if (normExam.includes('NDA') || normExam.includes('CDS') || normExam.includes('DEFENCE')) {
      recommendedBatchId = 'pw-nda-shaurya';
      reason = 'Armed forces written + SSB interview preparation.';
    } else if (normExam.includes('TEACH') || normExam.includes('CTET')) {
      recommendedBatchId = 'pw-ctet-target';
      reason = 'CTET Paper 1 & 2 target 135+ score batch.';
    }
  }

  // Fallback if not matched
  if (!recommendedBatchId) {
    recommendedBatchId = 'pw-lakshya-jee';
    reason = 'Popular all-round flagship competitive exam batch.';
  }

  const primaryBatch = db.findById('pw_batches', recommendedBatchId);
  const allBatches = db.getTable('pw_batches');

  // Find 2 alternative matches
  const alternatives = allBatches
    .filter(b => b.batch_id !== recommendedBatchId && (b.target_exam.includes(normExam) || b.target_class.includes(normClass)))
    .slice(0, 2);

  return {
    primary_recommendation: {
      batch: primaryBatch,
      match_score: 96,
      reason
    },
    alternative_matches: alternatives.map(b => ({
      batch: b,
      match_score: 82,
      reason: `Alternative option for ${b.target_exam}`
    }))
  };
}

/**
 * Section 6: PW Pitch Templates (Hindi & Hinglish)
 */
function generatePWPitchTemplates({ pwBatch, instituteVertical, instituteFee = 45000, instituteScholarship = 35 }) {
  const pwOriginal = pwBatch?.original_fees || 14999;
  const pwDiscounted = pwBatch?.discounted_fees || 6499;
  const ourFee = instituteFee;
  const ourDiscount = instituteScholarship;
  const ourFinalFee = Math.round(ourFee * ((100 - ourDiscount) / 100));

  return {
    template_1_general_comparison: {
      title: 'Template 1: When Parent Mentions PW Fee',
      language: 'Hinglish',
      script: `PW ek bahut popular institute hai jiska online fee ₹${pwDiscounted.toLocaleString('en-IN')}-₹${pwOriginal.toLocaleString('en-IN')} hai. Lekin hamare institute mein aapko same top-tier quality ₹${ourFinalFee.toLocaleString('en-IN')} mein milti hai. Sabse bada difference ye hai ki PW mein har live batch mein 500 se 1,000 students hote hain jahan personal attention possible nahi hota, jabki hamare batch mein sirf 30-40 students hote hain aur har student ko personal IITian mentor daily doubt solve karta hai.`
    },
    template_2_scholarship_counter: {
      title: 'Template 2: PW Scholarship vs Our Merit Scholarship',
      language: 'Hinglish',
      script: `PW ka PWSAT scholarship test hai jisme 25-75% discount milta hai. Lekin hamare institute mein hum academic merit aur previous marks ke basis par direct ${ourDiscount}% scholarship de rahe hain, jisse aapki final fees sirf ₹${ourFinalFee.toLocaleString('en-IN')} ho jaati hai. Saath hi hamare paas No-Cost 0% Interest EMI facility bhi available hai jisse aap ₹${Math.round(ourFinalFee / 6).toLocaleString('en-IN')}/month mein enroll kar sakte hain.`
    },
    template_3_head_to_head: {
      title: 'Template 3: PW vs Your Institute Feature Breakdown',
      language: 'Hinglish',
      script: `PW ki main strength hai affordability aur Alakh Pandey Sir ka brand. Lekin:\n1. Hamare teachers bhi IIT/NIT/AIIMS alumni hain jo offline aur small online batches mein padhate hain.\n2. Hamare batches sirf 30-40 students ke hain (vs 500+ in PW online).\n3. Daily 1-on-1 personal doubt counter aur physical test series.\n4. Higher verified selection rate: 91.8% vs mass online coaching ka estimated 15-20%.\nIsliye personal rank improvement ke liye hamara program unmatched hai.`
    }
  };
}

/**
 * Section 4: Competitive Advantage Analysis
 */
function calculateCompetitiveAdvantage(verticalId, pwBatchId, ourCustomFee) {
  const vertical = db.findById('verticals', verticalId);
  const pwBatch = db.findById('pw_batches', pwBatchId);

  if (!pwBatch) return null;

  const ourFee = ourCustomFee || (vertical ? vertical.base_fee : 35000);
  const pwOriginal = pwBatch.original_fees;
  const pwDiscounted = pwBatch.discounted_fees;

  const priceDifference = ourFee - pwDiscounted;
  const priceAdvantageType = priceDifference <= 0 ? 'Our Institute is Lower' : 'PW is Lower (Mass Online)';

  return {
    pricing: {
      pw_original_fees: pwOriginal,
      pw_discounted_fees: pwDiscounted,
      our_institute_fees: ourFee,
      price_difference: Math.abs(priceDifference),
      price_advantage_type: priceAdvantageType,
      legacy_competitor_fee: 155000 // Allen / Aakash
    },
    features_comparison: [
      { feature: 'Batch Size', pw: '500 - 1,000 Students (Mass)', ours: '30 - 40 Students (Cohorts)', advantage: 'Ours (10x More Personal Focus)' },
      { feature: 'Doubt Solving', pw: 'Chat / In-App AI Bot', ours: 'Daily 2-Hour 1-on-1 Live Faculty Counter', advantage: 'Ours' },
      { feature: 'Study Material', pw: 'PDF / Optional Courier', ours: 'Comprehensive Printed Books + Step-by-Step DPPs', advantage: 'Ours' },
      { feature: 'Test Series', pw: 'Online App Tests', ours: 'Physical Doorstep OMR + CBT NTA Interface', advantage: 'Ours' },
      { feature: 'Faculty Access', pw: 'One-Way Broadcast Video', ours: 'Two-Way Interactive Audio-Visual Solving', advantage: 'Ours' }
    ],
    teaching_quality: {
      pw_teachers: 'Celebrity Teachers (Broadcasting to Lakhs)',
      our_teachers: 'Dedicated Kota/IIT/AIIMS Specialists (Focusing on YOUR Child)',
      methodology: 'Interactive Socratic Dialogue vs One-way Mass Stream'
    },
    results_comparison: {
      pw_selection_rate: 'Estimated 18-22% (Mass ratio)',
      our_selection_rate: `${vertical ? vertical.success_rate_percentage : 91.8}% (Verified Cohort Ratio)`
    },
    market_positioning: {
      pw: 'Affordable + Accessible Mass Video Platform',
      ours: 'High-Touch Mentorship + Guaranteed Personal Rank Acceleration'
    }
  };
}

/**
 * Section 3: PWSAT Scholarship Calculator
 */
function calculatePWScholarship(originalFee, expectedScorePercent) {
  const fee = parseFloat(originalFee) || 14999;
  const score = Math.min(100, Math.max(0, parseFloat(expectedScorePercent) || 70));

  let discountPercent = 25;
  if (score >= 90) discountPercent = 75;
  else if (score >= 80) discountPercent = 60;
  else if (score >= 70) discountPercent = 50;
  else if (score >= 60) discountPercent = 35;

  const discountAmount = Math.round(fee * (discountPercent / 100));
  const finalFee = fee - discountAmount;
  const monthlyEmi = Math.round(finalFee / 6);

  return {
    original_fees: fee,
    expected_score: score,
    scholarship_awarded_percentage: discountPercent,
    scholarship_discount_amount: discountAmount,
    final_payable_fees: finalFee,
    emi_months: 6,
    monthly_emi_amount: monthlyEmi,
    validity: '1 Year from Test Date'
  };
}

module.exports = {
  recommendPWBatch,
  generatePWPitchTemplates,
  calculateCompetitiveAdvantage,
  calculatePWScholarship
};
