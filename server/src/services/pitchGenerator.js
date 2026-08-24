/**
 * PHYSICS WALLAH (PW) OFFICIAL COUNSELOR PITCH GENERATOR SERVICE
 * Generates high-converting 9-section counselor pitch scripts for PW Admissions Counselors.
 * Incorporates Alakh Pandey Sir's vision, PW's Kota top faculties, DPPs, Saarthi Doubt Engine,
 * Khazana, All India Test Series (AITS), PW Vidyapeeth offline centers, and PWSAT scholarships.
 */

function generatePitchScript({
  vertical,
  studentName = 'Student',
  parentName = 'Parent',
  academicScore = 85,
  budget = 15000,
  scholarshipPercent = 0,
  language = 'hinglish',
  counselorName = 'Physics Wallah Senior Academic Counselor',
  selectedBatch = null,
  deliveryMode = 'online' // 'online' | 'vidyapeeth' | 'hybrid'
}) {
  const vName = vertical ? vertical.vertical_name : 'IIT-JEE Preparation';
  const baseFee = vertical ? vertical.base_fee : 5499;
  const successRate = vertical ? vertical.success_rate_percentage : 92.4;
  const toppers = Array.isArray(vertical?.toppers) ? vertical.toppers : [];
  const topperName = toppers[0]?.topper_name || 'Mridul Agarwal (AIR 1)';
  const topperRank = toppers[0]?.rank_achieved || 'AIR 1';
  const topperScore = toppers[0]?.marks_or_percentile || 'Top Ranker';
  const durationMonths = vertical ? vertical.duration_months : 12;

  // Active PW running batches for this stream
  const liveBatches = Array.isArray(vertical?.live_batches)
    ? vertical.live_batches
    : typeof vertical?.live_batches === 'string'
    ? JSON.parse(vertical.live_batches)
    : [];

  const activeBatchNames = liveBatches.length > 0
    ? liveBatches.map(b => b.name).join(', ')
    : 'Arjuna, Lakshya, Prayas & Vidyapeeth Batches';

  // Fee calculation with PWSAT scholarship
  const discountRate = Math.min(scholarshipPercent, 75);
  const finalFee = Math.round(baseFee * ((100 - discountRate) / 100));
  const savings = baseFee - finalFee;
  const monthlyEmi = Math.round(finalFee / 6);

  if (language === 'english') {
    return {
      section_1_greeting: `Hello ${parentName ? `Mr./Mrs. ${parentName}` : 'Parent'} and ${studentName}! I am ${counselorName} calling directly from Physics Wallah (PW). I am reaching out to guide ${studentName} for their upcoming ${vName} journey. How are ${studentName}'s preparations going right now?`,
      section_2_vision: `At Physics Wallah, under Alakh Pandey Sir's leadership, our mission is simple: provide India's highest quality coaching with Kota's top faculty at the most affordable and honest fee structure, ensuring no deserving student is left behind.`,
      section_3_batch_recommendation: `For ${studentName}, our currently running flagship batch is ${selectedBatch ? selectedBatch : activeBatchNames}. This program covers complete NCERT fundamentals to advanced problem-solving with live interactive lectures.`,
      section_4_features: `Key highlights of our ${vName} program:\n1. Live interactive daily classes with Kota top faculties\n2. Daily Practice Problems (DPP) with step-by-step video solutions\n3. Saarthi 1-on-1 AI & Mentor Doubt Solving System\n4. Khazana Video Vault with complete recorded lectures of India's best teachers\n5. All India Test Series (AITS) matching the exact exam pattern.`,
      section_5_proof: `Our results speak for themselves: in ${vName}, our student ${topperName} secured ${topperRank} (${topperScore}). Overall, our students achieved a verified ${successRate}% selection rate.`,
      section_6_scholarship: `The standard fee for this complete program is ₹${baseFee.toLocaleString('en-IN')}. ${scholarshipPercent > 0 ? `With ${studentName}'s academic profile and PWSAT scholarship, you get an exclusive ${scholarshipPercent}% waiver, bringing the fee down to just ₹${finalFee.toLocaleString('en-IN')} (Saving ₹${savings.toLocaleString('en-IN')}).` : `With our No-Cost 0% Interest EMI, you can enroll for just ₹${monthlyEmi.toLocaleString('en-IN')}/month.`}`,
      section_7_objections: `If you are concerned about online vs offline: we also have PW Vidyapeeth offline centers in Kota, Delhi, Patna, and 80+ cities. In both modes, students receive physical study modules and personalized doubt support.`,
      section_8_closing: `Admissions for the upcoming ${selectedBatch || 'flagship batch'} are closing this week to maintain student-teacher mentor ratios. Shall I reserve ${studentName}'s seat and scholarship right now?`,
      section_9_summary: `Complete ${vName} program under Physics Wallah. Total Investment: ₹${finalFee.toLocaleString('en-IN')}. Includes Live Classes, DPPs, Saarthi Doubt Engine, AITS, and Khazana Access.`
    };
  }

  // Hinglish / Hindi Pitch Script (Default - High Conversion)
  return {
    section_1_greeting: `Namaste ${parentName ? `${parentName} ji` : 'Sir/Mam'} aur ${studentName}! Main ${counselorName} baat kar raha hoon Physics Wallah (PW) ke official admissions department se. Maine dekha ki ${studentName} ${vName} ki preparation plan kar rahe hain. Abhi unki taiyari kaisi chal rahi hai?`,
    section_2_vision: `Physics Wallah ka maksad Alakh Pandey Sir ke guidance mein yehi hai ki desh ke har student ko Kota aur Delhi ki best faculty se padhaya jaye, aur wo bhi pure Bharat ke sabse affordable fee mein, bina kisi quality compromise ke.`,
    section_3_batch_recommendation: `${studentName} ke academic target ke liye hamara currently active batch hai: **${selectedBatch ? selectedBatch : activeBatchNames}**. Isme basic concept building se lekar advanced ranker level tak complete syllabus cover hota hai.`,
    section_4_features: `PW ke is batch ke andar ${studentName} ko milta hai:\n1. 🎥 **Live Interactive Classes** Kota ki top faculty dwara.\n2. 📝 **Daily Practice Problems (DPP)** video solutions ke sath taaki daily concept revise ho sake.\n3. 🤖 **Saarthi 1-on-1 Doubt Engine** jahan student kabhi bhi apna doubt clear kar sakta hai.\n4. 📚 **Khazana Access** jahan India ke top teachers ke video lectures unlimted available hain.\n5. 🎯 **All India Test Series (AITS)** exact NTA/UPSC CBT pattern par.`,
    section_5_proof: `PW ke results pure India mein proven hain: ${vName} ke andar hamare student **${topperName}** ne **${topperRank}** hasil kiya (${topperScore}). Hamare batches ka verified selection rate **${successRate}%** raha hai.`,
    section_6_scholarship: `Is complete ${durationMonths} mahine ke program ki standard fees sirf ₹${baseFee.toLocaleString('en-IN')} hai. ${scholarshipPercent > 0 ? `Aur ${studentName} ke marks aur PWSAT scholarship ke tahat **${scholarshipPercent}% special scholarship** apply karne ke baad final fees sirf **₹${finalFee.toLocaleString('en-IN')}** reh jaati hai (Aapki bachat: ₹${savings.toLocaleString('en-IN')}).` : `Saath hi hamare paas **0% Interest No-Cost EMI** option bhi hai, jisse aap sirf **₹${monthlyEmi.toLocaleString('en-IN')}/mahina** mein enroll kar sakte hain.`}`,
    section_7_objections: `Agar aap offline padhai chahte hain, toh hamare paas **PW Vidyapeeth offline centers** bhi Kota, Delhi NCR, Patna, Lucknow, Varanasi, Kolkata samet 80+ cities mein available hain jahan physical classes aur printed study modules diye jaate hain.`,
    section_8_closing: `Is batch mein limited seats bachi hain taaki har student par mentor ka personal dhyan rahe. Kya main ${studentName} ke liye scholarship code apply karke admission link abhi WhatsApp par bhej doon?`,
    section_9_summary: `🎯 **Physics Wallah ${vName} Enrollment Script**:\n• Recommended Batch: ${selectedBatch ? selectedBatch : activeBatchNames}\n• Final Payable Fee: ₹${finalFee.toLocaleString('en-IN')} (${scholarshipPercent}% PWSAT Scholarship Applied)\n• Inclusions: Live Classes + DPPs + Saarthi Doubt Support + AITS + Khazana\n• Mode: Online PW App / PW Vidyapeeth Offline Centers`
  };
}

module.exports = {
  generatePitchScript
};
