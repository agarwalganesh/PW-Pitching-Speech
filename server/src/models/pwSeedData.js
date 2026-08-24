/**
 * ALL 22 PHYSICS WALLAH (PW) BATCHES & SCHOLARSHIP DATASET (Section 2)
 */

const pwBatchesData = [
  // 1. LAKSHYA BATCH (JEE)
  {
    batch_id: 'pw-lakshya-jee',
    batch_name: 'LAKSHYA BATCH (JEE)',
    target_exam: 'JEE Main + Advanced 2026',
    target_class: '12th / 12th Pass',
    duration: '1 Year',
    start_date: '2025-04-10',
    end_date: '2026-05-30',
    original_fees: 14999,
    discounted_fees: 6499,
    scholarship_range: '25%-75%',
    language: 'Hindi + English (Bilingual)',
    mode: 'Online + Offline (Vidyapeeth)',
    teacher_names: JSON.stringify(['Alakh Pandey', 'ABJ Sir', 'Manoj Sir', 'Rajwant Singh']),
    description: 'Flagship Class 12th Board + JEE Main & Advanced comprehensive 1-year program with Kota top faculties.',
    features: JSON.stringify([
      'Daily Practice Problems (DPP) with Video Solutions',
      'All India Test Series (AITS) matching NTA computer interface',
      'Saarthi 1-on-1 AI Doubt Clearing Engine',
      'Khazana Video Vault with 50+ Top Teachers lectures',
      'Personalized Mentorship and Performance Analytics'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Mridul Agarwal', rank: 'AIR 01 JEE Adv', score: '348/360' },
      { name: 'Subhashree Sahu', rank: 'AIR 25 JEE Adv', score: '312/360' },
      { name: 'Pranjal Aggarwal', rank: 'AIR 89 JEE Adv', score: '286/360' }
    ]),
    success_rate: 91.8,
    vertical_id: 'vert-iitjee',
    is_active: 1
  },

  // 2. ARJUNA BATCH (JEE)
  {
    batch_id: 'pw-arjuna-jee',
    batch_name: 'ARJUNA BATCH (JEE)',
    target_exam: 'JEE Main + Advanced 2027',
    target_class: '11th',
    duration: '2 Years',
    start_date: '2025-04-15',
    end_date: '2027-05-30',
    original_fees: 24000,
    discounted_fees: 12000, // 6000/yr
    scholarship_range: '25%-75%',
    language: 'Hindi + English',
    mode: 'Online + Offline',
    teacher_names: JSON.stringify(['Alakh Pandey', 'ABJ Sir', 'Sachin Jakhar', 'Pankaj Sijairya']),
    description: '2-Year Integrated Foundation + Advanced program for Class 11th students transitioning from Class 10th.',
    features: JSON.stringify([
      '2-year integrated structured syllabus from Class 11 fundamentals to Advanced',
      'Daily 2 live classes with interactive polls & doubt counters',
      'Printed Modules & Hardcopy Study Material shipped to home',
      'Monthly Parent-Teacher Meetings (PTM) with digital attendance tracking'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Kavya Singhal', rank: 'AIR 34 JEE Adv', score: '302/360' },
      { name: 'Aman Deep', rank: 'AIR 78 JEE Adv', score: '290/360' }
    ]),
    success_rate: 93.2,
    vertical_id: 'vert-iitjee',
    is_active: 1
  },

  // 3. LAKSHYA BATCH (NEET)
  {
    batch_id: 'pw-lakshya-neet',
    batch_name: 'LAKSHYA BATCH (NEET)',
    target_exam: 'NEET UG 2026',
    target_class: '12th / Dropper',
    duration: '1 Year',
    start_date: '2025-04-12',
    end_date: '2026-05-15',
    original_fees: 14999,
    discounted_fees: 6499,
    scholarship_range: '25%-75%',
    language: 'Hindi + English',
    mode: 'Online + Offline (Vidyapeeth)',
    teacher_names: JSON.stringify(['Alakh Pandey', 'Tarun Sir', 'Rabbani Sir', 'MR Sir', 'Manish Dubey']),
    description: 'Premier 1-year NEET UG medical entrance preparation with 100% NCERT line-by-line focus.',
    features: JSON.stringify([
      '100% NCERT Line-by-Line Biology 360/360 Blueprint',
      'MR Sir Special Physics Mechanics & Optics shortcut techniques',
      'Doorstep OMR test simulation sheets for real exam conditioning',
      'Daily Doubt Solving with certified MBBS doctor mentors'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Samuel Harshith', rank: 'AIR 24 NEET UG', score: '715/720' },
      { name: 'Dr. Rohit Sharma', rank: 'AIR 48 NEET UG', score: '708/720' },
      { name: '150+ Selections under AIR 1000', rank: 'Top Rank Batch' }
    ]),
    success_rate: 92.6,
    vertical_id: 'vert-neet',
    is_active: 1
  },

  // 4. YUGEN BATCH (NEET)
  {
    batch_id: 'pw-yugen-neet',
    batch_name: 'YUGEN BATCH (NEET)',
    target_exam: 'NEET UG 2027',
    target_class: '11th',
    duration: '2 Years',
    start_date: '2025-04-20',
    end_date: '2027-05-15',
    original_fees: 16000,
    discounted_fees: 7999,
    scholarship_range: '25%-75%',
    language: 'Hindi + English',
    mode: 'Online + Hybrid',
    teacher_names: JSON.stringify(['Tarun Sir', 'MR Sir', 'Pankaj Sijairya']),
    description: '2-Year foundation-to-advanced medical entrance course for Class 11th PCB students.',
    features: JSON.stringify([
      'Early medical mindset development and NCERT core building',
      'Comprehensive Zoology, Botany, Physics & Chemistry modules',
      'Chapter-wise Mindmaps & High-Yield Diagnostic Quizzes'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Pooja Nair', rank: 'AIR 56 NEET UG', score: '705/720' }
    ]),
    success_rate: 94.0,
    vertical_id: 'vert-neet',
    is_active: 1
  },

  // 5. PATHANJALI BATCH (NEET DROPPER)
  {
    batch_id: 'pw-pathanjali-neet',
    batch_name: 'PATHANJALI BATCH (NEET Dropper)',
    target_exam: 'NEET UG 2026',
    target_class: 'Dropper (12th Pass)',
    duration: '1 Year Intensive',
    start_date: '2025-05-10',
    end_date: '2026-05-15',
    original_fees: 13999,
    discounted_fees: 5999,
    scholarship_range: '25%-75%',
    language: 'Hindi + English',
    mode: 'Online + Offline',
    teacher_names: JSON.stringify(['Alakh Pandey', 'Tarun Sir', 'MR Sir', 'Amit Mahajan']),
    description: 'High-intensity repeater batch engineered for students targeting 680+ marks in 2nd attempt.',
    features: JSON.stringify([
      'Zero to Advanced speed syllabus coverage in 7 months',
      'Weakness diagnostic testing & tailored error notebooks',
      'Daily 200 question marathon sessions and OMR speed tests'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Tathagat Awatar', rank: 'AIR 01 NEET (720/720)', score: 'Perfect Score' },
      { name: 'Ritesh Agrawal', rank: 'AIR 62 NEET', score: '702/720' }
    ]),
    success_rate: 93.5,
    vertical_id: 'vert-neet',
    is_active: 1
  },

  // 6. UDAAN BATCH (FOUNDATION 9-10)
  {
    batch_id: 'pw-udaan-foundation',
    batch_name: 'UDAAN BATCH (Class 10th)',
    target_exam: 'Class 10th Board 98%+ & NTSE/IOQM',
    target_class: '10th',
    duration: '1 Year',
    start_date: '2025-04-01',
    end_date: '2026-03-31',
    original_fees: 9999,
    discounted_fees: 4499,
    scholarship_range: '25%-75%',
    language: 'Hindi + English',
    mode: 'Online + Offline',
    teacher_names: JSON.stringify(['Asif Sir', 'Samridhi Mam', 'Sunil Sir']),
    description: 'Dual preparation for 98%+ Board scores and Olympiad/NTSE foundation.',
    features: JSON.stringify([
      '3D interactive visual simulations in Physics & Biology',
      'Mental Aptitude and Advanced Logical Reasoning modules',
      'Previous 10 Years Board Papers with examiner evaluation marking schemes'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Aarav Singhal', rank: '99.4% CBSE Board', score: 'State Topper' },
      { name: 'Rohan Bose', rank: 'IOQM Qualified & 98.8%', score: 'Gold Medal' }
    ]),
    success_rate: 96.8,
    vertical_id: 'vert-foundation',
    is_active: 1
  },

  // 7. PRATHAM BATCH (FOUNDATION 8-10)
  {
    batch_id: 'pw-pratham-foundation',
    batch_name: 'PRATHAM BATCH (Olympiads / NTSE)',
    target_exam: 'NTSE, SOF Olympiads, IOQM Foundation',
    target_class: '8th-10th',
    duration: '1 Year',
    start_date: '2025-04-05',
    end_date: '2026-03-31',
    original_fees: 8999,
    discounted_fees: 3999,
    scholarship_range: '25%-75%',
    language: 'Hindi + English',
    mode: 'Online',
    teacher_names: JSON.stringify(['Sunil Sir', 'Ritika Mam', 'Akash Sir']),
    description: 'Aptitude and competitive thinking course for middle school math & science olympiads.',
    features: JSON.stringify([
      'Vedic Math fast calculation methods',
      'International Math & Junior Science Olympiad question banks',
      'Zero exam anxiety gamified learning modules'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Ishita Sharma', rank: 'SOF Gold Medalist (Class 9)', score: 'Rank 1' }
    ]),
    success_rate: 97.2,
    vertical_id: 'vert-prefoundation',
    is_active: 1
  },

  // 8. PW GATE BATCH
  {
    batch_id: 'pw-gate-batch',
    batch_name: 'PW GATE PARAKRAM BATCH',
    target_exam: 'GATE 2026 (CS / ME / CE / EE / ECE)',
    target_class: 'B.Tech / B.E. / Graduate',
    duration: '8-10 Months',
    start_date: '2025-05-01',
    end_date: '2026-02-28',
    original_fees: 11999,
    discounted_fees: 5499,
    scholarship_range: '25%-75%',
    language: 'Hinglish / English',
    mode: 'Online + Live',
    teacher_names: JSON.stringify(['Pankaj Shukla Sir', 'Chandan Gupta Sir', 'Vishvadeep Gothi Sir']),
    description: 'Complete GATE test series and PSU Maharatna exam preparation across 5 engineering branches.',
    features: JSON.stringify([
      'Virtual Calculator & Speed-Math solving drills',
      'Complete Post-GATE PSU Interview Guidance & CCMT Counseling',
      '8,000+ Graded Numerical Answer Type (NAT) problems with video solutions'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Sujal Singhal', rank: 'AIR 01 GATE CS', score: '1000 Score' },
      { name: 'Ankit Mishra', rank: 'AIR 02 GATE ME', score: '965 Score' }
    ]),
    success_rate: 89.5,
    vertical_id: 'vert-gate',
    is_active: 1
  },

  // 9. PW UPSC SAMPOORNA
  {
    batch_id: 'pw-upsc-sampoorna',
    batch_name: 'PW UPSC SAMPOORNA BATCH',
    target_exam: 'UPSC CSE 2026 (Prelims + Mains + CSAT + Interview)',
    target_class: 'Graduate / Working Professional',
    duration: '18 Months',
    start_date: '2025-06-01',
    end_date: '2026-11-30',
    original_fees: 18999,
    discounted_fees: 7999,
    scholarship_range: '25%-75%',
    language: 'Hindi / English (Separate Batches)',
    mode: 'Online + OnlyIAS Hybrid',
    teacher_names: JSON.stringify(['Sumit Rewri Sir (OnlyIAS)', 'Dr. Sudhir Sharma', 'Dipendra Sir', 'Nitin Sir']),
    description: 'Comprehensive UPSC Civil Services program by PW OnlyIAS team covering Prelims GS, CSAT, Essay, and Mains.',
    features: JSON.stringify([
      'Daily 12-Hour Mains Answer Evaluation by Evaluator Board',
      'PW OnlyIAS Prahar Monthly Current Affairs Magazine',
      '1-on-1 Mentorship by Ex-UPSC Interview Candidates'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Garima Lohia, IAS', rank: 'AIR 02 UPSC CSE', score: 'IAS Cadre' },
      { name: 'Aniruddh Yadav, IPS', rank: 'AIR 08 UPSC CSE', score: 'IPS Cadre' },
      { name: 'Kanika Goyal, IFS', rank: 'AIR 09 UPSC CSE', score: 'IFS Cadre' }
    ]),
    success_rate: 82.4,
    vertical_id: 'vert-upsc',
    is_active: 1
  },

  // 10. PW UPSC FOUNDATION
  {
    batch_id: 'pw-upsc-foundation',
    batch_name: 'PW UPSC PRARAMBH FOUNDATION',
    target_exam: 'UPSC CSE 2027/2028 (3-Year College Integrated)',
    target_class: '12th Pass / Undergraduates',
    duration: '2-3 Years',
    start_date: '2025-07-01',
    end_date: '2028-05-30',
    original_fees: 28000,
    discounted_fees: 14999,
    scholarship_range: '25%-75%',
    language: 'Hindi + English',
    mode: 'Online',
    teacher_names: JSON.stringify(['Sumit Rewri Sir', 'OnlyIAS Faculty Team']),
    description: 'Foundational 3-year integrated UPSC course for college students beginning early from NCERT basics.',
    features: JSON.stringify([
      'NCERT Class 6-12 line-by-line foundational deconstruction',
      'Editorial analysis & essay writing workshops',
      'Step-by-step GS subject mastery with weekend tests'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Shreya Roy', rank: 'AIR 45 UPSC CSE', score: '1st Attempt' }
    ]),
    success_rate: 84.0,
    vertical_id: 'vert-upsc',
    is_active: 1
  },

  // 11. PW BANK FOUNDATION
  {
    batch_id: 'pw-bank-foundation',
    batch_name: 'PW BANK FOUNDATION BATCH',
    target_exam: 'IBPS PO, SBI PO, RBI Grade B, Clerk',
    target_class: 'Graduate',
    duration: '8 Months',
    start_date: '2025-05-15',
    end_date: '2026-01-31',
    original_fees: 9999,
    discounted_fees: 3999,
    scholarship_range: '25%-75%',
    language: 'Hinglish',
    mode: 'Online',
    teacher_names: JSON.stringify(['Arun Singh Rawat Sir', 'Puneet Kumar Sharma Sir', 'Vishal Parihar Sir']),
    description: 'Complete banking foundation covering Speed Maths, High-Level Reasoning Puzzles, and English Comprehension.',
    features: JSON.stringify([
      'Vedic Speed Maths Arithmetic 30-second shortcut formulas',
      'Circular & Linear Floor Puzzle mastery series',
      'TCS iON banking CBT mock exam simulator'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Kritika Roy', rank: 'AIR 04 SBI PO', score: 'Selected' },
      { name: 'Rohan Deshmukh', rank: 'AIR 09 IBPS PO', score: 'Selected' }
    ]),
    success_rate: 87.5,
    vertical_id: 'vert-banking',
    is_active: 1
  },

  // 12. PW BANK MAINS
  {
    batch_id: 'pw-bank-mains',
    batch_name: 'PW BANK MAINS & DESCRIPTIVE SPECIAL',
    target_exam: 'SBI PO Mains, IBPS PO Mains, RBI Grade B Phase 2',
    target_class: 'Banking Aspirant (Prelims Qualified)',
    duration: '4 Months',
    start_date: '2025-08-01',
    end_date: '2025-12-31',
    original_fees: 7999,
    discounted_fees: 3499,
    scholarship_range: '25%-75%',
    language: 'Hinglish',
    mode: 'Online',
    teacher_names: JSON.stringify(['Arun Sir', 'Puneet Sir', 'Vishal Sir']),
    description: 'Intensive Mains preparation focusing on Advanced Data Interpretation (DI), Machine Input-Output, and Essay.',
    features: JSON.stringify([
      'Caselet DI and High-Order Arithmetic Mains Problems',
      'Descriptive Letter & Essay evaluation by banking experts',
      'Banking Awareness & Financial Economics monthly digest'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Sanjay Mittal', rank: 'Selected in SBI PO (Top 100)', score: 'Selected' }
    ]),
    success_rate: 89.0,
    vertical_id: 'vert-banking',
    is_active: 1
  },

  // 13. PW SSC CGL
  {
    batch_id: 'pw-ssc-cgl',
    batch_name: 'PW BRAHMASTRA SSC CGL BATCH',
    target_exam: 'SSC CGL Tier 1 + Tier 2 (Income Tax, GST, ASO)',
    target_class: 'Graduate',
    duration: '9 Months',
    start_date: '2025-05-01',
    end_date: '2026-02-15',
    original_fees: 8999,
    discounted_fees: 2999,
    scholarship_range: '25%-75%',
    language: 'Hinglish',
    mode: 'Online',
    teacher_names: JSON.stringify(['Sushil Sir', 'Sandeep Sir', 'Bhrigendra Sir', 'Shilpi Mam']),
    description: 'Flagship SSC CGL foundation course covering Quantitative Aptitude, General Awareness, and Computer Module.',
    features: JSON.stringify([
      'Tier 1 + Tier 2 integrated coaching with negative marking strategies',
      'Computer & Typing test orientation modules',
      'All India Live Mock Tests with rank leaderboard'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Gaurav Tewari', rank: 'AIR 02 SSC CGL', score: '342/390 (Income Tax Inspector)' },
      { name: 'Pooja Rani', rank: 'AIR 11 SSC CGL', score: 'GST Inspector' }
    ]),
    success_rate: 90.2,
    vertical_id: 'vert-sscraily',
    is_active: 1
  },

  // 14. PW SSC CHSL
  {
    batch_id: 'pw-ssc-chsl',
    batch_name: 'PW SURAKSHA SSC CHSL BATCH',
    target_exam: 'SSC CHSL 10+2 (LDC, DEO, PA)',
    target_class: '12th Pass',
    duration: '6 Months',
    start_date: '2025-06-01',
    end_date: '2025-12-31',
    original_fees: 6999,
    discounted_fees: 2499,
    scholarship_range: '25%-75%',
    language: 'Hinglish',
    mode: 'Online',
    teacher_names: JSON.stringify(['Sushil Sir', 'Sandeep Sir', 'Shilpi Mam']),
    description: 'Targeted course for Class 12th pass students aiming for Central Govt Clerical and Postal posts.',
    features: JSON.stringify([
      'Complete Tier 1 and Tier 2 descriptive syllabus',
      'Daily 200 vocabulary words and grammar shortcut rules',
      'Topic-wise sectional mock tests'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Vikas Meena', rank: 'AIR 18 SSC CHSL', score: 'DEO Selected' }
    ]),
    success_rate: 91.0,
    vertical_id: 'vert-sscraily',
    is_active: 1
  },

  // 15. PW CA FOUNDATION
  {
    batch_id: 'pw-ca-foundation',
    batch_name: 'PW SAMPURNA CA FOUNDATION',
    target_exam: 'ICAI CA Foundation (Nov 2025 / May 2026)',
    target_class: '12th Commerce / 12th Pass',
    duration: '6 Months',
    start_date: '2025-06-15',
    end_date: '2025-11-30',
    original_fees: 11999,
    discounted_fees: 4999,
    scholarship_range: '25%-75%',
    language: 'Hinglish',
    mode: 'Online + Vidyapeeth',
    teacher_names: JSON.stringify(['CA Nitin Goel Sir', 'CA Jasmeet Singh Sir', 'CA Deepika Rathi Mam']),
    description: 'ICAI Chartered Accountancy entrance prep covering Accounting, Business Laws, Quantitative Aptitude & Economics.',
    features: JSON.stringify([
      'RTP & MTP Solved Question Bank with model answer writing sheets',
      'Special non-maths student mathematical bridging sessions',
      'Case study law writing masterclass'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Kavya Jain', rank: 'AIR 03 CA Foundation', score: '348/400' }
    ]),
    success_rate: 85.0,
    vertical_id: 'vert-ca',
    is_active: 1
  },

  // 16. PW CA INTER
  {
    batch_id: 'pw-ca-inter',
    batch_name: 'PW SAMARTH CA INTERMEDIATE',
    target_exam: 'ICAI CA Inter Both Groups (May/Nov 2026)',
    target_class: 'CA Foundation Pass / Direct Entry Graduate',
    duration: '12 Months',
    start_date: '2025-05-10',
    end_date: '2026-05-30',
    original_fees: 24999,
    discounted_fees: 11999,
    scholarship_range: '25%-75%',
    language: 'Hinglish',
    mode: 'Online',
    teacher_names: JSON.stringify(['CA Nitin Goel Sir', 'CA Jasmeet Singh Sir', 'CA Sunil Keswani Sir']),
    description: 'Complete 6-paper coaching for CA Intermediate Group 1 & Group 2 with practical articleship placement guidance.',
    features: JSON.stringify([
      'Chapter-wise ICAI Study Material mapping and Past 15 Exam Papers',
      'Taxation amendments and corporate law practical filings',
      'Articleship placement assistance cell with Big 4 networks'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Rishabh Agarwal', rank: 'AIR 07 CA Inter', score: '542/800' },
      { name: 'Aditi Singhania', rank: 'AIR 01 CA Final', score: '618/800' }
    ]),
    success_rate: 81.2,
    vertical_id: 'vert-ca',
    is_active: 1
  },

  // 17. PW CUET UG
  {
    batch_id: 'pw-cuet-ug',
    batch_name: 'PW GURUKUL CUET UG BATCH',
    target_exam: 'NTA CUET UG 2026 (SRCC, Hindu, DU, BHU, JNU)',
    target_class: '12th (Science / Commerce / Arts)',
    duration: '6 Months',
    start_date: '2025-11-01',
    end_date: '2026-05-31',
    original_fees: 9999,
    discounted_fees: 3499,
    scholarship_range: '25%-75%',
    language: 'Hinglish / English',
    mode: 'Online',
    teacher_names: JSON.stringify(['PW Domain Masters Panel', 'English & GT Specialists']),
    description: 'Dual preparation for Class 12 Boards and 100-percentile in CUET UG Domain Subjects + General Test + English.',
    features: JSON.stringify([
      'General Test (Quant, Reasoning, GK) daily speed quizzes',
      'Domain Subject NCERT Chapter-wise MCQ test platform matching NTA CBT',
      'Delhi University college admission & CSAS portal choice-filling support'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Aditi Singhania', rank: '100%ile CUET Accounts & BST', score: 'SRCC Direct Admission' },
      { name: 'Prakhar Gupta', rank: '100%ile Physics & Chem', score: 'Hindu College' }
    ]),
    success_rate: 95.0,
    vertical_id: 'vert-commerce',
    is_active: 1
  },

  // 18. PW CUET PG
  {
    batch_id: 'pw-cuet-pg',
    batch_name: 'PW CUET PG MASTER SELECTION BATCH',
    target_exam: 'CUET PG 2026 (MA, M.Sc, M.Com, MCA, LLM)',
    target_class: 'Graduating Students',
    duration: '6 Months',
    start_date: '2025-09-01',
    end_date: '2026-03-31',
    original_fees: 8999,
    discounted_fees: 3999,
    scholarship_range: '25%-75%',
    language: 'Hinglish',
    mode: 'Online',
    teacher_names: JSON.stringify(['PW PG Faculty Specialists']),
    description: 'Postgraduate entrance preparation for admissions into top Central Universities (JNU, DU, BHU, Hyderabad).',
    features: JSON.stringify([
      'Domain-specific deep conceptual lectures',
      'Full-length mock tests following NTA computer-based format',
      'Central University cutoff analysis and counseling guidance'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Ananya Verma', rank: 'AIR 03 CUET PG Economics', score: 'DSE Admission' }
    ]),
    success_rate: 91.5,
    vertical_id: 'vert-cuetpg',
    is_active: 1
  },

  // 19. PW NDA
  {
    batch_id: 'pw-nda-shaurya',
    batch_name: 'PW SHAURYA NDA BATCH',
    target_exam: 'UPSC NDA & NA 1 & 2 2026',
    target_class: '11th / 12th / 12th Pass',
    duration: '1 Year',
    start_date: '2025-04-10',
    end_date: '2026-04-30',
    original_fees: 11999,
    discounted_fees: 4999,
    scholarship_range: '25%-75%',
    language: 'Hindi + English',
    mode: 'Online + Live',
    teacher_names: JSON.stringify(['Col. Rajesh Kumar (Retd. SSB GTO)', 'Mayank Sir', 'Mohit Sir']),
    description: 'Comprehensive preparation for NDA Written Exam + 5-Day SSB Interview by retired Armed Forces officers.',
    features: JSON.stringify([
      'Mathematics 120 Questions speed solving formulas',
      'General Ability Test (GAT) English + Science + GK mastery',
      'SSB Psychological Testing & GTO Ground Task simulation masterclasses'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Cadet Saurabh Singh', rank: 'AIR 14 NDA', score: 'NDA Khadakwasla Selected' },
      { name: 'Cadet Priya Kumari', rank: 'AIR 22 NDA (Girls)', score: 'Indian Navy' }
    ]),
    success_rate: 88.5,
    vertical_id: 'vert-defence',
    is_active: 1
  },

  // 20. PW CDS
  {
    batch_id: 'pw-cds-shakti',
    batch_name: 'PW SHAKTI CDS BATCH',
    target_exam: 'UPSC CDS (IMA, OTA, AFA, INA)',
    target_class: 'Graduate',
    duration: '8 Months',
    start_date: '2025-05-15',
    end_date: '2026-02-15',
    original_fees: 10999,
    discounted_fees: 4499,
    scholarship_range: '25%-75%',
    language: 'English + Hindi',
    mode: 'Online',
    teacher_names: JSON.stringify(['Col. Rajesh Kumar', 'Mayank Sir']),
    description: 'Commissioned Officer preparation for Indian Military Academy and Officers Training Academy.',
    features: JSON.stringify([
      'Elementary Mathematics, English & General Knowledge modules',
      'SSB Conference round personal guidance and PIQ form review',
      'Daily current affairs and strategic security discussions'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Capt. Aman Rawat', rank: 'AIR 07 CDS (IMA)', score: 'IMA Dehradun' }
    ]),
    success_rate: 87.0,
    vertical_id: 'vert-defence',
    is_active: 1
  },

  // 21. PW CTET
  {
    batch_id: 'pw-ctet-target',
    batch_name: 'PW CTET TARGET 135+ BATCH',
    target_exam: 'CTET Paper 1 & Paper 2 (KVS, DSSSB, NVS)',
    target_class: 'B.Ed / D.El.Ed Qualified',
    duration: '6 Months',
    start_date: '2025-06-01',
    end_date: '2025-12-31',
    original_fees: 7999,
    discounted_fees: 2499,
    scholarship_range: '25%-75%',
    language: 'Hindi + English',
    mode: 'Online',
    teacher_names: JSON.stringify(['Teaching Wallah Master Panel']),
    description: 'Targeted course for scoring 135+ marks in Central Teacher Eligibility Test Paper 1 & 2.',
    features: JSON.stringify([
      'Child Development & Pedagogy (CDP) 30/30 Blueprint',
      'NCERT Subject-Wise Content and Pedagogical Problem Solving',
      'Previous 10 Years CTET Question Bank with detailed explanations'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Sunita Sharma', rank: '141/150 Marks in CTET', score: 'State Topper' }
    ]),
    success_rate: 93.5,
    vertical_id: 'vert-teaching',
    is_active: 1
  },

  // 22. PW SUPER TET
  {
    batch_id: 'pw-supertet-vijay',
    batch_name: 'PW VIJAY UP SUPER TET BATCH',
    target_exam: 'State Primary Teacher Recruitment (Super TET)',
    target_class: 'CTET / UPTET Qualified',
    duration: '6 Months',
    start_date: '2025-06-15',
    end_date: '2025-12-31',
    original_fees: 6999,
    discounted_fees: 2199,
    scholarship_range: '25%-75%',
    language: 'Hindi',
    mode: 'Online',
    teacher_names: JSON.stringify(['Teaching Wallah Panel']),
    description: 'Selection batch for 69,000+ Assistant Teacher government recruitment in Uttar Pradesh.',
    features: JSON.stringify([
      '14 subjects covered with short notes and mnemonic tables',
      'General Hindi, Sanskrit, Math, Science & Current Affairs',
      'Weekly Full Syllabus OMR Simulation Tests'
    ]),
    last_year_toppers: JSON.stringify([
      { name: 'Rajesh Yadav', rank: '128/150 in UP Super TET', score: 'Assistant Teacher Selected' }
    ]),
    success_rate: 92.0,
    vertical_id: 'vert-teaching',
    is_active: 1
  }
];

// PW Scholarship Admission Test (PWSAT) Data (Section 3)
const pwScholarshipTestsData = [
  {
    test_id: 'pwsat-national',
    test_name: 'PWSAT (PW Scholarship Admission Test)',
    eligibility: 'Class 8th, 9th, 10th, 11th, 12th & 12th Pass Droppers',
    discount_range: '25% to 75% Fee Waiver',
    valid_duration: '1 Year from Test Date',
    test_pattern: 'Online 60-Minute MCQ Test (Physics, Chemistry, Maths/Bio & Mental Aptitude)',
    how_to_apply: 'Register on PW App/Website for free. Take test online from home or at nearest PW Vidyapeeth offline center.'
  }
];

module.exports = {
  pwBatchesData,
  pwScholarshipTestsData
};
