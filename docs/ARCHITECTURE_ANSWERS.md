# Architectural Decisions & Technical Answers (Section 14)

This document provides in-depth technical and domain answers to the 10 specific architectural questions posed in the system prompt.

---

### 1. How will the pitch builder auto-populate data when a vertical is selected?
**Architecture & Implementation:**
- **Trigger**: When a counselor clicks on or selects any of the 30 Verticals in the Pitch Builder wizard (or passes `?verticalId=...`), the client invokes the `/api/verticals/:id/pitch-preview` endpoint.
- **Data Aggregation**: The backend service (`pitchGenerator.js`) aggregates:
  1. Primary & secondary exams mapped to that vertical.
  2. Top 2–3 recent verified toppers (ranks, batch names, testimonials).
  3. Career outcomes with package figures.
  4. Base fee, configured merit scholarship discounts, and calculated No-Cost EMI monthly figures.
  5. Institute USPs vs competitor weaknesses.
- **Section 9 Synthesis**: The template engine generates the 8 standard blocks ([OPENING], [EXAM OVERVIEW], [TOPPER STORY - PROOF], [SUCCESS RATE], [CAREER OUTCOME], [FEES], [COMPETITION EDGE], [CLOSING]) in the selected language (Hinglish, English, or Hindi).
- **Client Hydration**: The UI auto-populates the editable textareas in Step 2, allowing counselors to customize greetings, parent names, or special scholarship percentages before presentation.

---

### 2. How will the system suggest the best vertical match for a student based on their profile?
**Architecture & Implementation:**
- **Engine**: Implemented via `aiRecommender.js` and accessible via the **AI Student Match** modal.
- **Evaluation Dimensions**:
  1. **Academic Stream**: Matches student's core domain (PCM $\rightarrow$ Engineering/IIT-JEE/GATE; PCB $\rightarrow$ NEET/Pharma/Nursing; Commerce $\rightarrow$ CA/CS/MBA; Arts/Law $\rightarrow$ CLAT/UPSC/State PSC).
  2. **Education Stage**: Evaluates Middle School (Pre-Foundation 6-8), Secondary (Foundation 9-10), Senior Secondary (11-12 boards/JEE/NEET), or College Graduate (UPSC/Banking/CAT/GATE/UGC-NET).
  3. **Target Career Aspirations**: Distinguishes between Premier College Admissions, Gazetted Government Administration, Corporate Big 4, or Overseas/Study Abroad pathways.
  4. **Budget & Timeline**: Compares the student's declared budget against vertical base fees to suggest the optimal program tier.
- **Output**: Returns the top 3-4 vertical matches scored from 45% to 98% with transparent justification and a 1-click button to load the pitch builder.

---

### 3. How will the market competition data be collected and updated?
**Architecture & Implementation:**
- **Benchmarking Engine**: The `competitors` and `market_analysis` relational entities store competitor fee structures, batch sizes, faculty models, and weak points for each vertical.
- **Exploitation Matrix**: For each competitor (e.g., Allen, FIITJEE, Aakash, Vision IAS), the system records verified structural flaws:
  - *Legacy Competitors*: Overcrowded lecture halls (120–180 students), high non-refundable fees, delayed physical doubt resolution.
  - *PW Advantage*: 40–60% fee affordability, smaller batches (avg 45), 24/7 AI diagnostic testing + daily 2-hour live clinics.
- **Admin Maintenance**: Super Admins and Department Heads can update market figures per exam cycle via `/api/market/competitors` to keep sales counters fresh.

---

### 4. How will counselors be efficiently matched to verticals they specialize in?
**Architecture & Implementation:**
- **Relational Mapping**: The system maintains both `counselors.assigned_verticals` (JSON array) and the explicit `counselor_vertical_mapping` table with expertise ratings (*Junior*, *Mid-Level*, *Senior*, *Lead Specialist*).
- **Department Boundary**: Each counselor belongs to exactly 1 department (e.g., Rajesh Kumar $\rightarrow$ Engineering; Priya Sharma $\rightarrow$ Medical) but can be assigned multiple verticals within their department's scope.
- **Dynamic Routing**: When a new lead is captured in the CRM, the system routes the lead to counselors who have active assignment and highest conversion rate in that vertical.

---

### 5. How will the system track which pitch converted which lead?
**Architecture & Implementation:**
- **Foreign Key Linkage**: Every pitch record stores an optional `lead_id` referencing the `leads` table.
- **Stage Lifecycle Transition**: When a counselor presents a pitch and updates its status to `Converted`, the backend:
  1. Updates `pitches.status = 'Converted'`.
  2. Automatically updates `leads.status = 'Enrolled'`.
  3. Increments the counselor's `success_stories` count.
  4. Recalculates counselor conversion rate: $\text{Rate} = \frac{\text{Success Stories}}{\text{Students Handled}} \times 100$.
  5. Computes department enrollment revenue.

---

### 6. How will success rate be calculated?
**Architecture & Implementation:**
- **Vertical Selection Rate**: Stored in `verticals.success_rate_percentage` based on audited previous year exam result verifications (e.g., NEET 92.4%, IIT-JEE 91.8%, CA 79.8%).
- **Counselor Conversion Rate**: Computed dynamically as:
  $$\text{Conversion Rate} = \frac{\text{Converted Pitches / Enrolled Leads}}{\text{Total Pitches Presented}} \times 100$$
- **Department Conversion Rate**: Aggregate percentage of leads enrolled versus total department inquiries.

---

### 7. How will follow-up reminders work?
**Architecture & Implementation:**
- **Automated Scheduling**: When saving a pitch in Step 3, the counselor selects a `follow_up_date`. The system creates an entry in `follow_ups`.
- **CRM Integration**: The counselor's dashboard surfaces pending follow-up cards sorted chronologically.
- **Status Lifecycle**: Counselors can mark follow-ups as *Pending*, *Completed*, or *Rescheduled* with custom notes on parent feedback.

---

### 8. How will multi-language pitch templates work?
**Architecture & Implementation:**
- **3 Supported Modes**:
  1. **Hinglish (Standard)**: Colloquial Hindi + English blend widely preferred by Indian parents (per Section 9).
  2. **English**: Professional formal tone for international streams, corporate certifications (ACCA/MBA), or South/East regional inquiries.
  3. **Hindi (Pure)**: Authentic Devanagari script for State Board, Vernacular, and regional Hindi-medium aspirants.
- **Live Translation/Formatting**: Toggling the language tab in Step 2 instantly re-renders all 8 sections while preserving student variables and fee calculations.

---

### 9. How will topper data be displayed compellingly?
**Architecture & Implementation:**
- **Topper Wall of Fame**: Grid of cards showcasing high-resolution student portraits, exam badges, rank highlights (AIR 01, AIR 03, 99.98%ile), and batch names.
- **Rich Video Modal**: Clicking "Story & Video" opens an interactive video player overlay featuring the topper's spoken testimonial, college placed, and package details.
- **Pitch Integration**: The top 2 verified rankers are embedded directly into Step 2 and the exported PDF deck as undeniable proof of institute pedigree.

---

### 10. How will the system ensure data accuracy and freshness?
**Architecture & Implementation:**
- **Role-Based Governance**: Only Super Admins and Department Heads have write/edit permissions on verticals, toppers, and competitor benchmarks. Counselors have read-only access to master data and write access to pitches/leads.
- **Audit Trails**: Major administrative edits, price updates, and topper additions log timestamps and user IDs.
- **Soft Deletes**: Verticals and counselors use `is_active` flags to preserve historical analytics and avoid broken references.
