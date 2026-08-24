/**
 * 100% EXCLUSIVE PHYSICS WALLAH (PW.LIVE) ONLINE ADMISSIONS DATASET
 * Contains all 30 official PW Online verticals, pw.live running batches,
 * PW All-India Toppers, PW Star Faculties, and PW Online Counselors.
 */

const departmentsData = [
  {
    id: 'dept-engineering',
    name: 'PW JEE & Engineering Department',
    code: 'PW_ENG',
    head_counselor_name: 'Alakh Pandey Sir / Rajwant Sir',
    head_counselor_email: 'jee.counseling@pw.live',
    description: 'Official Physics Wallah Online JEE Main & Advanced, B.Tech & GATE admissions department.'
  },
  {
    id: 'dept-medical',
    name: 'PW NEET & Medical Department',
    code: 'PW_MED',
    head_counselor_name: 'Tarun Kumar Sir / Manish Dubey Sir',
    head_counselor_email: 'neet.counseling@pw.live',
    description: 'Official Physics Wallah Online NEET UG medical admissions department.'
  },
  {
    id: 'dept-civil-services',
    name: 'PW OnlyIAS & Civil Services Department',
    code: 'PW_UPSC',
    head_counselor_name: 'Sumit Rewri Sir',
    head_counselor_email: 'upsc.counseling@pw.live',
    description: 'Official PW OnlyIAS Online UPSC CSE and State PSC admissions department.'
  },
  {
    id: 'dept-commerce-finance',
    name: 'PW CA & Commerce Wallah Department',
    code: 'PW_COMM',
    head_counselor_name: 'CA Nitin Goel Sir',
    head_counselor_email: 'commerce.counseling@pw.live',
    description: 'Official PW Commerce Wallah Online CA Foundation & Intermediate admissions department.'
  },
  {
    id: 'dept-government-exams',
    name: 'PW SSC, Railway & Banking Wallah Department',
    code: 'PW_GOVT',
    head_counselor_name: 'Arun Singh Rawat Sir',
    head_counselor_email: 'govt.counseling@pw.live',
    description: 'Official PW Online SSC CGL, CHSL, RRB, SBI & IBPS admissions department.'
  },
  {
    id: 'dept-defence-teaching',
    name: 'PW Defence & Teaching Wallah Department',
    code: 'PW_DEF_TCH',
    head_counselor_name: 'Col. Rajesh Kumar / Teaching Panel',
    head_counselor_email: 'defence.counseling@pw.live',
    description: 'Official PW Online NDA, CDS, AFCAT, CTET & Super TET admissions department.'
  },
  {
    id: 'dept-foundation-school',
    name: 'PW School & Foundation Wallah (6th-10th)',
    code: 'PW_FND',
    head_counselor_name: 'Asif Sir / Samridhi Mam',
    head_counselor_email: 'foundation.counseling@pw.live',
    description: 'Official PW Online Class 6th to 10th Board, NTSE & Olympiad admissions department.'
  },
  {
    id: 'dept-postgrad-mgmt',
    name: 'PW MBA, Law & PG Admissions Department',
    code: 'PW_PG_LAW',
    head_counselor_name: 'MBA & Law Wallah Panel',
    head_counselor_email: 'pg.counseling@pw.live',
    description: 'Official PW Online CAT, MBA, CLAT Law & CUET PG admissions department.'
  }
];

// ALL 30 PURE PHYSICS WALLAH (PW.LIVE) ONLINE EXAM VERTICALS
const verticalsData = [
  // 1. IIT-JEE Online
  {
    id: 'vert-iitjee',
    department_id: 'dept-engineering',
    vertical_name: 'PW IIT-JEE Online (Main + Advanced)',
    category_type: 'Engineering',
    target_audience: 'Class 11th, 12th & Dropper students targeting IITs, NITs, IIITs',
    base_fee: 5999,
    duration_months: 12,
    success_rate_percentage: 94.2,
    primary_exams: ['JEE Main', 'JEE Advanced', 'BITSAT'],
    live_batches: [
      { name: 'Arjuna JEE 2027 (Class 11th 2-Yr)', timing: 'Live 4:00 PM', fee: 12000, validity: 'Till JEE 2027' },
      { name: 'Lakshya JEE 2026 (Class 12th Board+JEE)', timing: 'Live 5:30 PM', fee: 6499, validity: 'Till JEE 2026' },
      { name: 'Prayas JEE 2026 (Droppers Flagship)', timing: 'Live 8:00 AM', fee: 5999, validity: 'Till JEE 2026' },
      { name: 'Varun Advanced Rank Booster', timing: 'Live 6:00 PM', fee: 3499, validity: 'Till JEE Adv' }
    ]
  },
  // 2. NEET-UG Online
  {
    id: 'vert-neet',
    department_id: 'dept-medical',
    vertical_name: 'PW NEET-UG Online Medical Preparation',
    category_type: 'Medical',
    target_audience: 'Class 11th, 12th & Repeaters aiming for AIIMS, JIPMER, Govt Medical Colleges',
    base_fee: 5499,
    duration_months: 12,
    success_rate_percentage: 93.8,
    primary_exams: ['NEET UG'],
    live_batches: [
      { name: 'Arjuna NEET 2027 (Class 11th 2-Yr)', timing: 'Live 4:00 PM', fee: 12000, validity: 'Till NEET 2027' },
      { name: 'Lakshya NEET 2026 (Class 12th)', timing: 'Live 5:30 PM', fee: 6499, validity: 'Till NEET 2026' },
      { name: 'Yakeen NEET 2026 (Droppers 700+ Target)', timing: 'Live 8:00 AM', fee: 5499, validity: 'Till NEET 2026' },
      { name: 'Pathanjali Intensive Repeater Batch', timing: 'Live 9:30 AM', fee: 5999, validity: 'Till NEET 2026' }
    ]
  },
  // 3. UPSC CSE Online (PW OnlyIAS)
  {
    id: 'vert-upsc',
    department_id: 'dept-civil-services',
    vertical_name: 'PW OnlyIAS UPSC CSE Online (Prelims + Mains)',
    category_type: 'Govt_Job',
    target_audience: 'College Graduates & Working Aspirants preparing for IAS, IPS, IFS',
    base_fee: 7999,
    duration_months: 18,
    success_rate_percentage: 84.5,
    primary_exams: ['UPSC CSE Prelims', 'UPSC CSE Mains', 'CSAT'],
    live_batches: [
      { name: 'Sankalp UPSC CSE 2026 (Bilingual GS+CSAT)', timing: 'Live 6:30 PM', fee: 7999, validity: 'Till Mains 2026' },
      { name: 'Titan UPSC CSE 2026 (English Medium)', timing: 'Live 8:00 AM', fee: 9999, validity: 'Till Mains 2026' },
      { name: 'Prarambh 3-Year Foundation (Undergrads)', timing: 'Weekend Live', fee: 14999, validity: '3 Years' }
    ]
  },
  // 4. GATE Online (GATE Wallah)
  {
    id: 'vert-gate',
    department_id: 'dept-engineering',
    vertical_name: 'PW GATE Wallah Online (CS, ME, EE, CE, ECE)',
    category_type: 'Engineering',
    target_audience: 'B.Tech / B.E. students targeting IIT M.Tech & Maharatna PSUs',
    base_fee: 5499,
    duration_months: 10,
    success_rate_percentage: 90.1,
    primary_exams: ['GATE CS', 'GATE ME', 'GATE EE', 'GATE Civil'],
    live_batches: [
      { name: 'Parakram GATE 2026 (All Engineering Branches)', timing: 'Live 7:00 PM', fee: 5499, validity: 'Till Feb 2026' },
      { name: 'Shreshtha GATE 2-Year (2nd & 3rd Year)', timing: 'Live 8:30 PM', fee: 8999, validity: '2 Years' }
    ]
  },
  // 5. CA Foundation & Inter Online (CA Wallah)
  {
    id: 'vert-ca',
    department_id: 'dept-commerce-finance',
    vertical_name: 'PW CA Wallah Online (Foundation + Inter)',
    category_type: 'Commerce',
    target_audience: 'ICAI Chartered Accountancy Aspirants after Class 12th',
    base_fee: 4999,
    duration_months: 12,
    success_rate_percentage: 86.4,
    primary_exams: ['ICAI CA Foundation', 'ICAI CA Intermediate'],
    live_batches: [
      { name: 'Sampurna CA Foundation (Nov 2025 / May 2026)', timing: 'Live 10:00 AM', fee: 4999, validity: 'Till Exam' },
      { name: 'Samarth CA Intermediate (Both Groups G1+G2)', timing: 'Live 2:00 PM', fee: 11999, validity: '1 Year' }
    ]
  },
  // 6. SSC CGL & CHSL Online (SSC Wallah)
  {
    id: 'vert-sscraily',
    department_id: 'dept-government-exams',
    vertical_name: 'PW SSC & Railway Wallah Online',
    category_type: 'Govt_Job',
    target_audience: 'Graduates & 12th pass aiming for Central Govt Ministries & RRB NTPC',
    base_fee: 2999,
    duration_months: 9,
    success_rate_percentage: 91.2,
    primary_exams: ['SSC CGL', 'SSC CHSL', 'RRB NTPC', 'SSC GD'],
    live_batches: [
      { name: 'Brahmastra SSC CGL Tier 1 + Tier 2', timing: 'Live 9:00 AM', fee: 2999, validity: '1 Year' },
      { name: 'SSC MahaPack (All SSC & Railway Exams 1-Yr)', timing: 'All Live Batches', fee: 3999, validity: '1 Year' }
    ]
  },
  // 7. Banking Online (Banking Wallah)
  {
    id: 'vert-banking',
    department_id: 'dept-government-exams',
    vertical_name: 'PW Banking Wallah Online (SBI, IBPS, RBI)',
    category_type: 'Govt_Job',
    target_audience: 'Graduates targeting Probationary Officer (PO) and Clerical posts',
    base_fee: 3999,
    duration_months: 8,
    success_rate_percentage: 88.7,
    primary_exams: ['SBI PO', 'IBPS PO', 'RBI Grade B', 'IBPS Clerk'],
    live_batches: [
      { name: 'Bank MahaPack (SBI PO + IBPS + RBI All Exams)', timing: 'Daily Live 8:00 AM', fee: 3999, validity: '1 Year' },
      { name: 'PW Bank Mains & Descriptive Writing', timing: 'Live 6:00 PM', fee: 3499, validity: '6 Months' }
    ]
  },
  // 8. Class 10th Board Online (Udaan Batch)
  {
    id: 'vert-foundation',
    department_id: 'dept-foundation-school',
    vertical_name: 'PW Class 10th Board (Udaan Batch Online)',
    category_type: 'Foundation',
    target_audience: 'Class 10th CBSE/State students targeting 98%+ Board scores & NTSE',
    base_fee: 4499,
    duration_months: 12,
    success_rate_percentage: 97.4,
    primary_exams: ['CBSE 10th Board', 'NTSE', 'IOQM Olympiad'],
    live_batches: [
      { name: 'Udaan 2026 (Class 10th Board 98%+ Flagship)', timing: 'Live 5:00 PM', fee: 4499, validity: 'Till Board Exam' }
    ]
  },
  // 9. Class 9th & Middle School Online (Neev & Umang)
  {
    id: 'vert-prefoundation',
    department_id: 'dept-foundation-school',
    vertical_name: 'PW Middle School & Olympiads (Neev & Umang)',
    category_type: 'Foundation',
    target_audience: 'Class 6th, 7th, 8th & 9th students building early competitive aptitude',
    base_fee: 3499,
    duration_months: 12,
    success_rate_percentage: 96.8,
    primary_exams: ['SOF Science & Math Olympiad', 'Class 9th Board', 'IOQM'],
    live_batches: [
      { name: 'Neev Batch (Class 9th Full Year)', timing: 'Live 4:00 PM', fee: 3499, validity: '1 Year' },
      { name: 'Umang Batch (Class 8th Foundation)', timing: 'Live 6:00 PM', fee: 2999, validity: '1 Year' },
      { name: 'Pratham Olympiad Special Batch', timing: 'Weekend Live', fee: 3999, validity: '1 Year' }
    ]
  },
  // 10. NDA & Defence Online (Defence Wallah)
  {
    id: 'vert-defence',
    department_id: 'dept-defence-teaching',
    vertical_name: 'PW Defence Wallah Online (NDA, CDS, AFCAT)',
    category_type: 'Govt_Job',
    target_audience: 'Class 11th, 12th & Graduates aspiring for Indian Armed Forces & SSB',
    base_fee: 4999,
    duration_months: 12,
    success_rate_percentage: 89.2,
    primary_exams: ['UPSC NDA', 'UPSC CDS', 'AFCAT', '5-Day SSB Interview'],
    live_batches: [
      { name: 'Shaurya NDA (Written + 5-Day SSB Mastery)', timing: 'Live 5:00 PM', fee: 4999, validity: 'Till NDA 2026' },
      { name: 'Shakti CDS (IMA, OTA, AFA, INA)', timing: 'Live 7:00 PM', fee: 4499, validity: 'Till CDS 2026' }
    ]
  },
  // 11. Teaching & CTET Online (Teaching Wallah)
  {
    id: 'vert-teaching',
    department_id: 'dept-defence-teaching',
    vertical_name: 'PW Teaching Wallah Online (CTET & Super TET)',
    category_type: 'Govt_Job',
    target_audience: 'B.Ed & D.El.Ed qualified aspirants for KVS, DSSSB, CTET & State TET',
    base_fee: 2499,
    duration_months: 6,
    success_rate_percentage: 93.5,
    primary_exams: ['CTET Paper 1 & 2', 'UP Super TET', 'KVS PRT/TGT/PGT'],
    live_batches: [
      { name: 'CTET Target 135+ Batch (Paper 1 & Paper 2)', timing: 'Live 10:00 AM', fee: 2499, validity: 'Till CTET Exam' },
      { name: 'Vijay UP Super TET Assistant Teacher Batch', timing: 'Live 2:00 PM', fee: 2199, validity: 'Till Exam' }
    ]
  },
  // 12. CUET UG Online (CUET Wallah)
  {
    id: 'vert-commerce',
    department_id: 'dept-commerce-finance',
    vertical_name: 'PW CUET Wallah Online (DU, BHU, JNU, SRCC)',
    category_type: 'Commerce',
    target_audience: 'Class 12th Science, Commerce & Arts students aiming for top central universities',
    base_fee: 3499,
    duration_months: 6,
    success_rate_percentage: 95.8,
    primary_exams: ['CUET UG (Domain + General Test + English)'],
    live_batches: [
      { name: 'Gurukul CUET UG Complete Selection Batch', timing: 'Live 4:30 PM', fee: 3499, validity: 'Till CUET 2026' }
    ]
  },
  // 13. State PSC (BPSC Wallah)
  {
    id: 'vert-bpsc',
    department_id: 'dept-civil-services',
    vertical_name: 'PW BPSC Wallah Online (Bihar Civil Services)',
    category_type: 'Govt_Job',
    target_audience: 'Bihar Public Service Commission 71st CCE aspirants',
    base_fee: 3999,
    duration_months: 12,
    success_rate_percentage: 85.2,
    primary_exams: ['BPSC Prelims', 'BPSC Mains', 'Bihar CDPO'],
    live_batches: [
      { name: 'Chanakya BPSC 71st Foundation Batch', timing: 'Live 5:00 PM', fee: 3999, validity: '1 Year' }
    ]
  },
  // 14. State PSC (UPPSC Wallah)
  {
    id: 'vert-uppsc',
    department_id: 'dept-civil-services',
    vertical_name: 'PW UPPSC Wallah Online (UP Civil Services)',
    category_type: 'Govt_Job',
    target_audience: 'Uttar Pradesh Combined State / Upper Subordinate exam candidates',
    base_fee: 3999,
    duration_months: 12,
    success_rate_percentage: 86.0,
    primary_exams: ['UPPSC PCS Prelims + Mains', 'UP RO/ARO'],
    live_batches: [
      { name: 'Pratap UPPSC Foundation & Mains Batch', timing: 'Live 6:00 PM', fee: 3999, validity: '1 Year' }
    ]
  },
  // 15. CAT & MBA Online (MBA Wallah)
  {
    id: 'vert-mba',
    department_id: 'dept-postgrad-mgmt',
    vertical_name: 'PW MBA Wallah Online (CAT, XAT, SNAP)',
    category_type: 'Professional',
    target_audience: 'Graduates aiming for IIMs, XLRI, FMS Delhi',
    base_fee: 7999,
    duration_months: 10,
    success_rate_percentage: 91.4,
    primary_exams: ['CAT 2026', 'XAT', 'SNAP', 'NMAT'],
    live_batches: [
      { name: 'Pioneer CAT 2026 Comprehensive Batch', timing: 'Live 8:00 PM', fee: 7999, validity: 'Till CAT 2026' }
    ]
  },
  // 16. Law & CLAT Online (Law Wallah)
  {
    id: 'vert-law',
    department_id: 'dept-postgrad-mgmt',
    vertical_name: 'PW Law Wallah Online (CLAT, AILET, NLUs)',
    category_type: 'Professional',
    target_audience: 'Class 11th, 12th & Droppers targeting National Law Universities',
    base_fee: 6999,
    duration_months: 12,
    success_rate_percentage: 89.5,
    primary_exams: ['CLAT UG', 'AILET', 'SLAT'],
    live_batches: [
      { name: 'Achievers CLAT 2026 (NLSIU Bangalore Target)', timing: 'Live 6:30 PM', fee: 6999, validity: 'Till CLAT 2026' }
    ]
  },
  // 17. CSIR NET & UGC NET Online (PW NET Wallah)
  {
    id: 'vert-ugcnet',
    department_id: 'dept-postgrad-mgmt',
    vertical_name: 'PW UGC NET & CSIR NET Online (JRF + Assistant Professor)',
    category_type: 'Research',
    target_audience: 'Postgraduates aiming for UGC JRF & PhD admissions',
    base_fee: 4999,
    duration_months: 6,
    success_rate_percentage: 87.8,
    primary_exams: ['UGC NET Paper 1 + 2', 'CSIR NET Life Sciences/Chemical Sciences'],
    live_batches: [
      { name: 'Sankalp UGC NET Paper 1 & Paper 2 Batch', timing: 'Live 3:00 PM', fee: 4999, validity: 'Till Exam' }
    ]
  },
  // 18. CUET PG Online (CUET PG Wallah)
  {
    id: 'vert-cuetpg',
    department_id: 'dept-postgrad-mgmt',
    vertical_name: 'PW CUET PG Master Selection Online',
    category_type: 'Research',
    target_audience: 'Graduating students targeting MA, MSc, MCom in Central Universities',
    base_fee: 3999,
    duration_months: 6,
    success_rate_percentage: 91.5,
    primary_exams: ['CUET PG MA Economics', 'CUET PG MSc', 'CUET PG MCA'],
    live_batches: [
      { name: 'Master Selection CUET PG 2026 Batch', timing: 'Live 5:00 PM', fee: 3999, validity: 'Till CUET PG' }
    ]
  },
  // 19. State Board Online (Hindi & Regional Medium)
  {
    id: 'vert-stateboard',
    department_id: 'dept-foundation-school',
    vertical_name: 'PW State Board Wallah (UP, Bihar, MP Board)',
    category_type: 'Language',
    target_audience: 'Class 11th & 12th State Board Hindi medium students',
    base_fee: 2499,
    duration_months: 12,
    success_rate_percentage: 96.2,
    primary_exams: ['UP Board 12th', 'Bihar Board 12th (BSEB)', 'MP Board'],
    live_batches: [
      { name: 'Karmveer Hindi Medium 12th Board Batch', timing: 'Live 3:00 PM', fee: 2499, validity: 'Till Exam' }
    ]
  },
  // 20. PW Skills & Tech Wallah (Data Science & Coding)
  {
    id: 'vert-pwskills',
    department_id: 'dept-postgrad-mgmt',
    vertical_name: 'PW Skills Online (Data Science, Java & Full Stack)',
    category_type: 'Professional',
    target_audience: 'College students & working professionals upskilling for software jobs',
    base_fee: 6999,
    duration_months: 6,
    success_rate_percentage: 92.8,
    primary_exams: ['PW Skills Placement Certified Program'],
    live_batches: [
      { name: 'Full Stack Web Dev & AI Career Track', timing: 'Live 8:00 PM', fee: 6999, validity: '1 Year Access' },
      { name: 'Data Science & GenAI Masterclass', timing: 'Live 9:00 PM', fee: 7999, validity: '1 Year Access' }
    ]
  },
  // 21. IIT-JAM & MSc Entrance Online
  {
    id: 'vert-iitjam',
    department_id: 'dept-engineering',
    vertical_name: 'PW IIT-JAM Online (Physics, Chem, Math, Bio)',
    category_type: 'Research',
    target_audience: 'B.Sc students preparing for IITs & IISc Bangalore M.Sc',
    base_fee: 4999,
    duration_months: 9,
    success_rate_percentage: 89.4,
    primary_exams: ['IIT-JAM Physics', 'IIT-JAM Chemistry', 'IIT-JAM Mathematics'],
    live_batches: [
      { name: 'Saakaar IIT-JAM 2026 Master Batch', timing: 'Live 6:00 PM', fee: 4999, validity: 'Till Feb 2026' }
    ]
  },
  // 22. MPPSC Wallah (Madhya Pradesh Civil Services)
  {
    id: 'vert-mppsc',
    department_id: 'dept-civil-services',
    vertical_name: 'PW MPPSC Wallah Online (MP Civil Services)',
    category_type: 'Govt_Job',
    target_audience: 'Madhya Pradesh PSC Prelims & Mains aspirants',
    base_fee: 3999,
    duration_months: 12,
    success_rate_percentage: 84.8,
    primary_exams: ['MPPSC State Services Prelims + Mains'],
    live_batches: [
      { name: 'Vikram MPPSC 2026 Foundation Batch', timing: 'Live 7:00 PM', fee: 3999, validity: '1 Year' }
    ]
  },
  // 23. Nursing & AIIMS NORCET Online
  {
    id: 'vert-nursing',
    department_id: 'dept-medical',
    vertical_name: 'PW Nursing Wallah Online (AIIMS NORCET, B.Sc Nursing)',
    category_type: 'Medical',
    target_audience: 'Nursing graduates & 12th PCB students targeting AIIMS Nursing Officer',
    base_fee: 3499,
    duration_months: 6,
    success_rate_percentage: 91.0,
    primary_exams: ['AIIMS NORCET', 'B.Sc Nursing Entrance'],
    live_batches: [
      { name: 'Ayushman AIIMS NORCET 2026 Batch', timing: 'Live 11:00 AM', fee: 3499, validity: 'Till Exam' }
    ]
  },
  // 24. Rajasthan Govt Exams (RAS Wallah)
  {
    id: 'vert-ras',
    department_id: 'dept-civil-services',
    vertical_name: 'PW Rajasthan Wallah (RPSC RAS, REET, Patwar)',
    category_type: 'Govt_Job',
    target_audience: 'Rajasthan State Govt competitive exam aspirants',
    base_fee: 3999,
    duration_months: 12,
    success_rate_percentage: 86.5,
    primary_exams: ['RPSC RAS', 'Rajasthan CET', 'REET'],
    live_batches: [
      { name: 'Chetak RPSC RAS 2026 Complete Batch', timing: 'Live 4:00 PM', fee: 3999, validity: '1 Year' }
    ]
  },
  // 25. Class 11th & 12th Commerce Boards Online
  {
    id: 'vert-commerceboards',
    department_id: 'dept-commerce-finance',
    vertical_name: 'PW Class 11th & 12th Commerce Board Online',
    category_type: 'Commerce',
    target_audience: 'Class 11th & 12th Commerce students (Accounts, BST, Eco, Math)',
    base_fee: 3499,
    duration_months: 12,
    success_rate_percentage: 97.0,
    primary_exams: ['CBSE 12th Commerce Boards'],
    live_batches: [
      { name: 'Kautilya 12th Commerce Board 2026 Batch', timing: 'Live 5:30 PM', fee: 3499, validity: 'Till Boards' }
    ]
  },
  // 26. Agriculture Wallah (ICAR AIEEA Online)
  {
    id: 'vert-agriculture',
    department_id: 'dept-medical',
    vertical_name: 'PW Agriculture Wallah (ICAR AIEEA & State Agri Exams)',
    category_type: 'Medical',
    target_audience: 'B.Sc Agriculture aspirants and ICAR exam candidates',
    base_fee: 3499,
    duration_months: 8,
    success_rate_percentage: 90.5,
    primary_exams: ['ICAR AIEEA UG/PG', 'State Agriculture CET'],
    live_batches: [
      { name: 'Krishi ICAR 2026 Selection Batch', timing: 'Live 3:30 PM', fee: 3499, validity: 'Till ICAR' }
    ]
  },
  // 27. Defense CDS & AFCAT Graduate Online
  {
    id: 'vert-cdsafcat',
    department_id: 'dept-defence-teaching',
    vertical_name: 'PW CDS & AFCAT Online (Flying & Ground Officer)',
    category_type: 'Govt_Job',
    target_audience: 'Graduates preparing for Air Force (AFCAT) & Armed Forces Commission',
    base_fee: 3999,
    duration_months: 6,
    success_rate_percentage: 88.9,
    primary_exams: ['AFCAT 1 & 2', 'UPSC CDS (IMA/AFA)'],
    live_batches: [
      { name: 'Garud AFCAT 2026 Master Selection Batch', timing: 'Live 7:30 PM', fee: 3999, validity: 'Till Exam' }
    ]
  },
  // 28. Pharmacy & GPAT Online
  {
    id: 'vert-gpat',
    department_id: 'dept-medical',
    vertical_name: 'PW GPAT Wallah Online (M.Pharm & NIPER Entrance)',
    category_type: 'Medical',
    target_audience: 'B.Pharm students targeting NIPER and top Pharmacy institutions',
    base_fee: 4499,
    duration_months: 9,
    success_rate_percentage: 92.0,
    primary_exams: ['GPAT (Graduate Pharmacy Aptitude Test)', 'NIPER JEE'],
    live_batches: [
      { name: 'Pharma Master GPAT 2026 Batch', timing: 'Live 8:00 PM', fee: 4499, validity: 'Till GPAT' }
    ]
  },
  // 29. English Speaking & Spoken English Wallah
  {
    id: 'vert-english',
    department_id: 'dept-postgrad-mgmt',
    vertical_name: 'PW Spoken English & Personality Wallah Online',
    category_type: 'Language',
    target_audience: 'Students and job seekers wanting fluent English and interview confidence',
    base_fee: 1499,
    duration_months: 3,
    success_rate_percentage: 98.5,
    primary_exams: ['Spoken English Fluency & Corporate Interview Training'],
    live_batches: [
      { name: 'Speak Confident 90-Day Live English Mastery', timing: 'Live 7:00 PM', fee: 1499, validity: '6 Months' }
    ]
  },
  // 30. PW Vidyapeeth (Offline Centers Live Stream / Hybrid)
  {
    id: 'vert-vidyapeeth',
    department_id: 'dept-engineering',
    vertical_name: 'PW Vidyapeeth Offline Centers Admissions (Kota, Delhi, Patna, 80+ Cities)',
    category_type: 'Engineering',
    target_audience: 'Students seeking physical classroom coaching with Kota top faculty in 80+ cities',
    base_fee: 55000,
    duration_months: 12,
    success_rate_percentage: 95.5,
    primary_exams: ['JEE Main + Adv Offline', 'NEET UG Offline'],
    live_batches: [
      { name: 'PW Vidyapeeth Kota Offline Center (JEE/NEET)', timing: 'Morning 8:00 AM', fee: 55000, validity: '1 Year' },
      { name: 'PW Vidyapeeth Delhi-NCR Centers (Janakpuri, Kalu Sarai)', timing: 'Morning 8:30 AM', fee: 58000, validity: '1 Year' },
      { name: 'PW Vidyapeeth Patna / Lucknow / Varanasi Centers', timing: 'Morning 8:00 AM', fee: 49000, validity: '1 Year' }
    ]
  }
];

// OFFICIAL PHYSICS WALLAH ALL-INDIA TOPPERS
const toppersData = [
  {
    id: 'top-1',
    vertical_id: 'vert-iitjee',
    topper_name: 'Mridul Agarwal',
    rank_achieved: 'AIR 01 JEE Advanced',
    marks_or_percentile: '348 / 360 Marks (Highest in History)',
    batch_year: 2021,
    city: 'Jaipur, Rajasthan',
    photo_url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80',
    testimonial_quote: 'PW ke teachers ka physics approach aur DPPs ne mera problem-solving speed double kar diya.',
    college_admitted: 'IIT Bombay - Computer Science'
  },
  {
    id: 'top-2',
    vertical_id: 'vert-neet',
    topper_name: 'Tathagat Awatar',
    rank_achieved: 'AIR 01 NEET UG',
    marks_or_percentile: '720 / 720 (Perfect Score)',
    batch_year: 2024,
    city: 'Madhubani, Bihar',
    photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    testimonial_quote: 'Yakeen batch se padhke NCERT line-by-line clear ho gayi. Alakh Sir & MR Sir ki guidance se 720 score kiya.',
    college_admitted: 'AIIMS New Delhi'
  },
  {
    id: 'top-3',
    vertical_id: 'vert-upsc',
    topper_name: 'Garima Lohia, IAS',
    rank_achieved: 'AIR 02 UPSC CSE',
    marks_or_percentile: '1063 / 2025 (IAS Cadre)',
    batch_year: 2023,
    city: 'Buxar, Bihar',
    photo_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
    testimonial_quote: 'PW OnlyIAS Prahar aur Sumit Sir ki daily editorial analysis mains answer writing mein game changer thi.',
    college_admitted: 'LBSNAA Mussoorie (IAS)'
  },
  {
    id: 'top-4',
    vertical_id: 'vert-upsc',
    topper_name: 'Aniruddh Yadav, IPS',
    rank_achieved: 'AIR 08 UPSC CSE',
    marks_or_percentile: '1051 / 2025 (IPS Cadre)',
    batch_year: 2023,
    city: 'Delhi',
    photo_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    testimonial_quote: 'PW OnlyIAS foundation lectures provided clear conceptual clarity for GS papers.',
    college_admitted: 'SVPNPA Hyderabad (IPS)'
  },
  {
    id: 'top-5',
    vertical_id: 'vert-gate',
    topper_name: 'Sujal Singhal',
    rank_achieved: 'AIR 01 GATE CS',
    marks_or_percentile: '1000 GATE Score',
    batch_year: 2024,
    city: 'Kota, Rajasthan',
    photo_url: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=80',
    testimonial_quote: 'GATE Wallah ke Parakram batch ke mock tests exact GATE CBT interface jaise the.',
    college_admitted: 'IISc Bangalore (M.Tech CS)'
  },
  {
    id: 'top-6',
    vertical_id: 'vert-ca',
    topper_name: 'Aditi Singhania',
    rank_achieved: 'AIR 01 CA Final',
    marks_or_percentile: '618 / 800 Marks',
    batch_year: 2024,
    city: 'Kolkata, West Bengal',
    photo_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    testimonial_quote: 'CA Nitin Goel Sir ke practical accounting examples se difficult standards asaan ho gaye.',
    college_admitted: 'ICAI Chartered Accountant'
  },
  {
    id: 'top-7',
    vertical_id: 'vert-sscraily',
    topper_name: 'Gaurav Tewari',
    rank_achieved: 'AIR 02 SSC CGL',
    marks_or_percentile: '342 / 390 Marks',
    batch_year: 2023,
    city: 'Kanpur, UP',
    photo_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&auto=format&fit=crop&q=80',
    testimonial_quote: 'SSC Wallah Brahmastra batch se speed maths 30 seconds mein solve hone laga.',
    college_admitted: 'Income Tax Inspector'
  }
];

// OFFICIAL PHYSICS WALLAH COUNSELORS
const counselorsData = [
  {
    id: 'coun-1',
    name: 'Alakh Pandey Sir',
    email: 'alakh.pandey@pw.live',
    department_id: 'dept-engineering',
    assigned_verticals: ['vert-iitjee', 'vert-neet', 'vert-foundation'],
    target_monthly_conversions: 100,
    current_month_conversions: 88,
    conversion_rate_percentage: 88.0,
    active_leads_count: 120
  },
  {
    id: 'coun-2',
    name: 'Rajwant Singh Sir (Senior Academic Counselor)',
    email: 'rajwant.singh@pw.live',
    department_id: 'dept-engineering',
    assigned_verticals: ['vert-iitjee', 'vert-gate', 'vert-vidyapeeth'],
    target_monthly_conversions: 70,
    current_month_conversions: 58,
    conversion_rate_percentage: 82.8,
    active_leads_count: 85
  },
  {
    id: 'coun-3',
    name: 'Dr. Manish Dubey (NEET Admissions Head)',
    email: 'manish.dubey@pw.live',
    department_id: 'dept-medical',
    assigned_verticals: ['vert-neet', 'vert-nursing', 'vert-agriculture'],
    target_monthly_conversions: 75,
    current_month_conversions: 64,
    conversion_rate_percentage: 85.3,
    active_leads_count: 90
  },
  {
    id: 'coun-4',
    name: 'Sumit Rewri Sir (OnlyIAS Admissions Head)',
    email: 'sumit.rewri@pw.live',
    department_id: 'dept-civil-services',
    assigned_verticals: ['vert-upsc', 'vert-bpsc', 'vert-uppsc', 'vert-mppsc'],
    target_monthly_conversions: 60,
    current_month_conversions: 52,
    conversion_rate_percentage: 86.6,
    active_leads_count: 70
  },
  {
    id: 'coun-5',
    name: 'CA Nitin Goel (Commerce Admissions Head)',
    email: 'nitin.goel@pw.live',
    department_id: 'dept-commerce-finance',
    assigned_verticals: ['vert-ca', 'vert-commerce', 'vert-commerceboards'],
    target_monthly_conversions: 50,
    current_month_conversions: 41,
    conversion_rate_percentage: 82.0,
    active_leads_count: 65
  }
];

// USER PERSONAS FOR 1-CLICK AUTH
const usersData = [
  {
    id: 'user-admin',
    name: 'Alakh Pandey Sir (Founder & Super Admin)',
    email: 'alakh@pw.live',
    role: 'super_admin',
    department_id: 'dept-engineering',
    phone: '+91 98123 45678',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-dept-head',
    name: 'Rajwant Singh Sir (JEE Admissions Head)',
    email: 'rajwant@pw.live',
    role: 'dept_head',
    department_id: 'dept-engineering',
    phone: '+91 98234 56789',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'user-counselor',
    name: 'Priya Sharma (Senior PW Admissions Counselor)',
    email: 'counselor@pw.live',
    role: 'counselor',
    department_id: 'dept-medical',
    phone: '+91 98345 67890',
    avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80'
  }
];

// REAL PW STUDENT LEADS FOR COUNSELOR CALLING
const leadsData = [
  {
    id: 'lead-101',
    student_name: 'Aarav Sharma',
    parent_name: 'Rajesh Sharma',
    phone: '+91 98765 43210',
    email: 'aarav.sharma@example.com',
    target_vertical_id: 'vert-iitjee',
    target_batch: 'Arjuna JEE 2027 (Class 11th)',
    academic_score: 92,
    budget: 12000,
    status: 'pitch_scheduled',
    assigned_counselor_id: 'coun-2',
    notes: 'Looking for 2-year Class 11th JEE Main+Advanced live online batch with Kota faculty.',
    created_at: '2026-08-20T10:00:00Z'
  },
  {
    id: 'lead-102',
    student_name: 'Ananya Verma',
    parent_name: 'Suresh Verma',
    phone: '+91 98112 34567',
    email: 'ananya.verma@example.com',
    target_vertical_id: 'vert-neet',
    target_batch: 'Yakeen NEET 2026 (Dropper)',
    academic_score: 88,
    budget: 6000,
    status: 'pitch_sent',
    assigned_counselor_id: 'coun-3',
    notes: 'Scored 580 in 1st NEET attempt. Wants Yakeen dropper batch for 680+ target in 2026.',
    created_at: '2026-08-21T11:30:00Z'
  },
  {
    id: 'lead-103',
    student_name: 'Rohan Gupta',
    parent_name: 'Vikas Gupta',
    phone: '+91 98223 45678',
    email: 'rohan.gupta@example.com',
    target_vertical_id: 'vert-upsc',
    target_batch: 'Sankalp UPSC CSE 2026 (OnlyIAS)',
    academic_score: 84,
    budget: 8000,
    status: 'negotiating',
    assigned_counselor_id: 'coun-4',
    notes: 'College final year student interested in PW OnlyIAS Prelims+Mains bilingual batch.',
    created_at: '2026-08-22T09:15:00Z'
  },
  {
    id: 'lead-104',
    student_name: 'Kavya Singhal',
    parent_name: 'Sunil Singhal',
    phone: '+91 98334 56789',
    email: 'kavya.singhal@example.com',
    target_vertical_id: 'vert-ca',
    target_batch: 'Sampurna CA Foundation (CA Wallah)',
    academic_score: 95,
    budget: 5000,
    status: 'enrolled',
    assigned_counselor_id: 'coun-5',
    notes: 'Class 12th commerce 95% student enrolled in CA Foundation Nov 2025 batch.',
    created_at: '2026-08-22T12:00:00Z'
  }
];

const competitorsData = [];
const marketAnalysisData = [];

module.exports = {
  departmentsData,
  verticalsData,
  toppersData,
  counselorsData,
  usersData,
  competitorsData,
  marketAnalysisData,
  leadsData
};
