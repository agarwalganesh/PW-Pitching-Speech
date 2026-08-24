# Physics Wallah (PW) Competitor Intelligence & Batch Benchmark Module

A dedicated intelligence module integrated into the **Counselor Pitching Platform** to provide counselor training, objection handling, fee comparison, and student batch guidance against Physics Wallah (PW).

---

## 🌟 Overview & Architecture

The module stores **all 22 official Physics Wallah batches** across JEE, NEET, GATE, UPSC, SSC, Banking, CA, CUET, Defence, Teaching, and Foundation streams. It equips counselors with:
1. Exact competitor pricing benchmarks (Original vs Discounted).
2. PWSAT scholarship calculation & counter-scholarship formulas.
3. Decision-rule recommendation engine matching student profiles.
4. Auto-generated objection handling scripts in **Hindi & Hinglish** (Section 6).
5. Regional market share & price sensitivity analytics.

---

## 📊 Database Entities (Section 1)

1. `pw_batches`: Master table for 22 PW batches (`batch_id`, `batch_name`, `target_exam`, `target_class`, `duration`, `original_fees`, `discounted_fees`, `scholarship_range`, `teacher_names`, `features`, `last_year_toppers`, `success_rate`, `vertical_id`).
2. `pw_batch_subjects`: Granular subject and faculty breakdown with total lecture hours.
3. `pw_batch_features`: Key curriculum and study kit deliverables.
4. `pw_competitor_mapping`: Direct foreign key mapping between your 30 verticals and PW batches.
5. `pw_scholarship_tests`: PWSAT exam structure, discount ranges (25%-75%), and test formats.

---

## 🎯 Complete 22 PW Batches Pre-Loaded (Section 2)

| # | Batch Name | Target Exam | Target Class | PW Disc. Fee | Key Faculty |
|---|---|---|---|---|---|
| 1 | **Lakshya Batch (JEE)** | JEE Main + Adv 2026 | 12th / 12th Pass | ₹6,499 | Alakh Pandey, ABJ Sir, Manoj Sir |
| 2 | **Arjuna Batch (JEE)** | JEE Main + Adv 2027 | 11th (2-Year) | ₹12,000 | Alakh Pandey, Sachin Sir, Pankaj Sir |
| 3 | **Lakshya Batch (NEET)** | NEET UG 2026 | 12th / Dropper | ₹6,499 | Alakh Pandey, Tarun Sir, MR Sir |
| 4 | **Yugen Batch (NEET)** | NEET UG 2027 | 11th (2-Year) | ₹7,999 | Tarun Sir, MR Sir, Pankaj Sir |
| 5 | **Pathanjali Batch (NEET)** | NEET UG 2026 | Dropper (12th Pass) | ₹5,999 | Alakh Pandey, Tarun Sir, MR Sir |
| 6 | **Udaan Batch** | Class 10th & NTSE | 10th (1-Year) | ₹4,499 | Asif Sir, Samridhi Mam, Sunil Sir |
| 7 | **Pratham Batch** | Olympiads & NTSE | 8th-10th | ₹3,999 | Sunil Sir, Ritika Mam, Akash Sir |
| 8 | **PW GATE Parakram** | GATE 2026 & PSU | B.Tech / Graduate | ₹5,499 | Pankaj Shukla Sir, Chandan Sir |
| 9 | **PW UPSC Sampoorna** | UPSC CSE 2026 | Graduate / Professional | ₹7,999 | Sumit Rewri Sir (OnlyIAS), Sudhir Sir |
| 10 | **PW UPSC Prarambh** | UPSC CSE 3-Yr Foundation | 12th Pass Undergrad | ₹14,999 | Sumit Rewri Sir & OnlyIAS Team |
| 11 | **PW Bank Foundation** | SBI / IBPS PO & Clerk | Graduate | ₹3,999 | Arun Rawat Sir, Puneet Sharma Sir |
| 12 | **PW Bank Mains** | Banking Mains & Descriptive | Prelims Qualified | ₹3,499 | Arun Sir, Puneet Sir, Vishal Sir |
| 13 | **PW Brahmastra SSC CGL** | SSC CGL Tier 1 + 2 | Graduate | ₹2,999 | Sushil Sir, Sandeep Sir, Shilpi Mam |
| 14 | **PW Suraksha SSC CHSL** | SSC CHSL (10+2) | 12th Pass | ₹2,499 | Sushil Sir, Sandeep Sir, Shilpi Mam |
| 15 | **PW Sampurna CA Foundation** | ICAI CA Foundation | 12th Commerce | ₹4,999 | CA Nitin Goel, CA Jasmeet Singh |
| 16 | **PW Samarth CA Inter** | ICAI CA Inter Both Groups | Foundation Pass | ₹11,999 | CA Nitin Goel, CA Sunil Keswani |
| 17 | **PW Gurukul CUET UG** | CUET UG 2026 | 12th (All Streams) | ₹3,499 | PW Domain Masters & English Team |
| 18 | **PW CUET PG Selection** | Central Univ Master's | Graduates | ₹3,999 | PW PG Faculty Specialists |
| 19 | **PW Shaurya NDA** | UPSC NDA 1 & 2 2026 | 11th / 12th | ₹4,999 | Col. Rajesh Kumar (Retd. GTO), Mayank Sir |
| 20 | **PW Shakti CDS** | UPSC CDS (IMA/OTA) | Graduates | ₹4,499 | Col. Rajesh Kumar, Mayank Sir |
| 21 | **PW CTET Target 135+** | CTET Paper 1 & 2 | B.Ed / D.El.Ed | ₹2,499 | Teaching Wallah Master Panel |
| 22 | **PW Vijay UP Super TET** | Assistant Teacher Bharti | TET Qualified | ₹2,199 | Teaching Wallah Master Panel |

---

## ⚡ REST API Endpoints (Section 7)

- `GET /api/pw-batches` — List all PW batches with query filters (`exam`, `target_class`, `min_fee`, `max_fee`, `search`).
- `GET /api/pw-batches/:id` — Single batch details including subjects, features, toppers, and objection pitch templates.
- `POST /api/pw-batches` *(Admin)* — Add new PW competitor batch.
- `PUT /api/pw-batches/:id` *(Admin)* — Update fee structures or features.
- `DELETE /api/pw-batches/:id` *(Admin)* — Delete obsolete competitor record.
- `GET /api/pw-scholarship/info` — PWSAT exam overview.
- `POST /api/pw-scholarship/check-eligibility` — Compute PWSAT discount percentage and 6-month EMI.
- `GET /api/pw-comparison/:vertical_id` — Head-to-head comparison between your institute and PW.
- `POST /api/pw-comparison/calculate-advantage` — Dynamic price advantage and gap analysis.
- `POST /api/pw-recommend` — Section 5 rule-based PW batch recommendation engine.
- `GET /api/pw-analytics` — Regional market share, price elasticity, and student switching drivers.

---

## 💬 Section 6: Objection Pitching Scripts

### 1. General Comparison (Fee Objection)
> *"PW ek bahut popular institute hai jiska online fee ₹6,499-₹14,999 hai. Lekin hamare institute mein aapko same top-tier quality personal attention ke sath milti hai. Sabse bada difference ye hai ki PW mein har live batch mein 500 se 1,000 students hote hain jahan personal attention possible nahi hota, jabki hamare batch mein sirf 30-40 students hote hain aur har student ko personal IITian mentor daily doubt solve karta hai."*

### 2. Scholarship Comparison (PWSAT Objection)
> *"PW ka PWSAT scholarship test hai jisme 25-75% discount milta hai. Lekin hamare institute mein hum academic merit aur previous marks ke basis par direct scholarship de rahe hain, jisse aapki final fees affordable ho jaati hai aur saath hi 0% No-Cost EMI facility bhi available hai."*

### 3. Head-to-Head Feature Counter
> *"PW ki main strength hai affordability aur Alakh Pandey Sir ka brand. Lekin hamare teachers bhi IIT/NIT/AIIMS alumni hain jo small batches (30-40 students) mein padhate hain, daily 2-hour live 1-on-1 doubt counter dete hain aur hamara verified selection rate 91.8% hai."*

---

## 📜 Business Rules (Section 12)
1. **Competitor Reference**: Marked strictly as competitor intel for counselor training and objection counters.
2. **Fair Comparison**: Focus on our strengths (cohort size, personal doubt clearing, physical OMR) without unprofessional disparagement.
3. **Admin Governance**: Only Super Admins and Department Heads can edit or add batches.
