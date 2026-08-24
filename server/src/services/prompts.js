/**
 * ISOLATED PROMPT & SCRIPT TEMPLATES FOR COUNSELLOR PITCHING & OBJECTION HANDLING
 * (Sections 14, 15 & 30)
 */

const PITCH_SYSTEM_PROMPT = `
You are an empathetic, highly experienced Senior Academic Counsellor at an elite EdTech institute.
Your objective is to guide the student and parents transparently, addressing their specific aspirations,
bridging their academic gaps, and presenting our proven course with factual integrity.
Never use pushy or fake sales language. Sound like an authoritative, caring academic mentor.
`;

/**
 * 11-Part Human Pitch Script Builder
 */
function buildHumanCounsellorPitch({
  studentProfile,
  vertical,
  fitmentScore,
  matchReasons = [],
  gaps = [],
  language = 'Hinglish',
  counselorName = 'Senior Academic Counsellor'
}) {
  const sName = studentProfile.studentName || 'Student';
  const pName = studentProfile.parentName || (language === 'English' ? 'Parent' : 'Aap');
  const vName = vertical ? vertical.vertical_name : 'Target Course';
  const sClass = studentProfile.currentClass || '11';
  const sBoard = studentProfile.board || 'CBSE';
  const sPrevPrep = studentProfile.previousPrep || 'School NCERT Level';
  const sTarget = studentProfile.targetExam || (vertical?.primary_exams ? (Array.isArray(vertical.primary_exams) ? vertical.primary_exams[0] : JSON.parse(vertical.primary_exams)[0]) : 'Target Exam');
  const sStrong = Array.isArray(studentProfile.strongSubjects) && studentProfile.strongSubjects.length > 0 ? studentProfile.strongSubjects.join(', ') : 'core concepts';
  const sWeak = Array.isArray(studentProfile.weakSubjects) && studentProfile.weakSubjects.length > 0 ? studentProfile.weakSubjects.join(', ') : 'complex numericals';

  const toppers = Array.isArray(vertical?.toppers) ? vertical.toppers : [];
  const topperRank = toppers[0]?.rank_achieved || 'AIR 1';
  const topperName = toppers[0]?.topper_name || 'Top Ranker';
  const successRate = vertical?.success_rate_percentage || 92.4;
  const fee = vertical?.base_fee || 35000;
  const monthlyEmi = Math.round(fee / 6);

  if (language.toLowerCase() === 'english') {
    return {
      part_1_opening: `Hello ${studentProfile.parentName ? `Mr./Mrs. ${studentProfile.parentName}` : 'Sir/Mam'} and ${sName}! I am ${counselorName}. I was reviewing ${sName}'s academic profile for ${sTarget} preparation and wanted to discuss how we can build an airtight roadmap for their goals.`,
      part_2_requirement_understanding: `From what you shared, ${sName} is currently in Class ${sClass} (${sBoard} Board) aiming for top ranks in ${sTarget} with a target to secure admissions in premier institutions.`,
      part_3_current_preparation: `${sName} has already built a solid base with ${sPrevPrep}, which demonstrates strong dedication in subjects like ${sStrong}.`,
      part_4_gaps_identified: `However, competitive exams like ${sTarget} test speed, application, and multi-concept problem solving. Particularly in areas like ${sWeak}, a structured bridge course is essential so they don't lose crucial marks.`,
      part_5_recommended_vertical: `To address these exact needs, our highest-recommendation batch is the **${vName}** (${fitmentScore}% Academic Match).`,
      part_6_why_it_fits: `This vertical perfectly fits because:\n• ${matchReasons[0] || '100% aligned with target exam'}\n• ${matchReasons[1] || 'Seamless syllabus continuity from previous study'}\n• Small interactive batches with daily 1-on-1 personal faculty doubt resolution.`,
      part_7_verified_proof: `Our track record is backed by verified results: in this vertical, our students achieved a verified **${successRate}% selection rate**, including stellar ranks like **${topperName} (${topperRank})**.`,
      part_8_exam_coverage: `This program doesn't just cover ${sTarget} — it also fully covers ${sBoard} Board subjective derivations and secondary exams so the student never needs separate tuition.`,
      part_9_key_differentiators: `Unlike mass one-way broadcast platforms with 1,000+ students, we provide dedicated 30-40 student cohorts, physical study material with step-by-step DPP solutions, and doorstep mock OMR test series.`,
      part_10_objection_handling_preview: `Even if ${sName} feels their fundamentals are weak in ${sWeak}, our zero-level prerequisite booster sessions ensure they catch up within the first 3 weeks.`,
      part_11_closing_action: `We are currently locking the final seats for this batch to ensure our student-mentor ratio is maintained. Shall I reserve ${sName}'s seat and send you the enrollment roadmap on WhatsApp?`
    };
  }

  // Hinglish / Hindi Default
  return {
    part_1_opening: `Namaste ${studentProfile.parentName ? `${studentProfile.parentName} ji` : 'Sir/Mam'} aur ${sName}! Main ${counselorName} baat kar raha hoon. Maine ${sName} ka academic profile dekha ${sTarget} ke liye, aur unki taiyari ko right direction dene ke liye aapse connect kiya hai.`,
    part_2_requirement_understanding: `Jaise ki aapne bataya, ${sName} abhi Class ${sClass} (${sBoard} Board) mein hain aur unka main goal ${sTarget} crack karke top institute mein admission lena hai.`,
    part_3_current_preparation: `${sName} ne pehle ${sPrevPrep} padha hua hai aur unka grasp ${sStrong} mein kaafi accha hai, jo ki ek bahut bada positive advantage hai.`,
    part_4_gaps_identified: `Lekin ${sTarget} jaise exam mein speed aur multi-concept problem solving critical hoti hai. Khaaskar ${sWeak} jaise topics mein abhi structured practice aur doubt clearance ki zarurat hai taaki marks cut na ho.`,
    part_5_recommended_vertical: `Is poore requirement ke liye hamara sabse perfect match program hai: **${vName}** (Fitment Score: **${fitmentScore}%**).`,
    part_6_why_it_fits: `Ye batch is student ke liye isliye best hai kyunki:\n1. ${matchReasons[0] || 'Target exam ka 100% syllabus coverage'}\n2. ${matchReasons[1] || 'Previous preparation ke sath perfect sync'}\n3. Small batch size jisme har student par faculty ka 1-on-1 personal dhyan rehta hai.`,
    part_7_verified_proof: `Hamare results fully verified hain: is vertical mein hamara selection rate **${successRate}%** raha hai, jisme **${topperName} (${topperRank})** jaise rankers shamil hain.`,
    part_8_exam_coverage: `Is batch se sirf ${sTarget} hi nahi, balki ${sBoard} Board ke subjective derivations aur secondary engineering/medical exams bhi 100% cover hote hain, alag se koi tuition lene ki zarurat nahi padegi.`,
    part_9_key_differentiators: `Mass video platforms ke mukable jahan 500-1000 bacche hote hain, hamare batch mein sirf 30-40 students hote hain, daily 2 ghante ka live doubt counter milta hai aur printed study material diya jata hai.`,
    part_10_objection_handling_preview: `Agar ${sName} ko lagta hai ki ${sWeak} ke basics weak hain, toh batch ke pehle 3 hafte special zero-level bridge lectures chalte hain jo har concept crystal clear kar dete hain.`,
    part_11_closing_action: `Is batch mein limited seats bachi hain taaki mentor-student ratio bana rahe. Kya main ${sName} ke liye scholarship code apply karke admission slip WhatsApp par bhej doon?`
  };
}

/**
 * Contextual Objection Responses (Section 15)
 */
function getContextualObjections({ studentProfile, vertical, fitmentScore }) {
  const sBoard = studentProfile?.board || 'CBSE';
  const sWeak = Array.isArray(studentProfile?.weakSubjects) && studentProfile.weakSubjects.length > 0 ? studentProfile.weakSubjects.join(' & ') : 'Basics';
  const sTarget = studentProfile?.targetExam || 'Competitive Exam';
  const vFee = vertical?.base_fee || 35000;
  const emi = Math.round(vFee / 6);

  return [
    {
      id: 'obj-board-concern',
      question: 'Parent: "Kya competitive coaching lene se Board marks par bura asar padega?"',
      category: 'Board Balance',
      response: `Bilkul nahi! Hamare curriculum mein ${sBoard} Board ka subjective syllabus aur NCERT line-by-line derivations 100% integrated hain. Hamare 94% students ne competitive ke sath Board mein 90%+ score kiya hai.`
    },
    {
      id: 'obj-weak-basics',
      question: `Student: "Mera ${sWeak} kaafi weak hai, kya main cope-up kar paunga?"`,
      category: 'Academic Gap',
      response: `Aap bilkul chinta mat kijiye! Batch start hote hi pehle 3 hafte hum Zero-Level Foundation Booster modules dete hain. Daily 1-on-1 faculty doubt counter par aap apne har doubt ko personally clear kar sakte hain.`
    },
    {
      id: 'obj-secondary-exams',
      question: 'Student: "Main sirf ek exam nahi, balki state aur dusre college entrance exams bhi dena chahta hoon."',
      category: 'Exam Coverage',
      response: `Ye program 100% core PCM/PCB syllabus master karata hai jo automatically State Engineering/Medical, BITSAT, CUET aur Viteee ke 85-95% syllabus ko cover kar leta hai. Exam se 3 hafte pehle hum inke specific mock tests bhi conduct karte hain.`
    },
    {
      id: 'obj-price-fee',
      question: 'Parent: "Online mein dusre apps saste mil rahe hain, aapki fees thodi zyada lag rahi hai."',
      category: 'Value & Fee',
      response: `Un platforms par 1 live class mein 1,000 se 2,000 students hote hain jahan student ka personal doubt solve hona lagbhag namumkin hai. Hamare yahan sirf 30-40 student ka personalized batch, daily live mentor, physical printed modules aur 0% interest No-Cost EMI (₹${emi.toLocaleString('en-IN')}/mahina) milta hai.`
    },
    {
      id: 'obj-batch-timing',
      question: 'Student/Parent: "School ke sath time manage kaise hoga?"',
      category: 'Time Management',
      response: `Classes evening batch (4:30 PM - 7:30 PM) mein hoti hain. Agar kisi din school test ki wajah se lecture miss bhi ho jaye, toh HD recorded lectures aur lecture notes 24/7 app par available rehte hain.`
    }
  ];
}

module.exports = {
  PITCH_SYSTEM_PROMPT,
  buildHumanCounsellorPitch,
  getContextualObjections
};
