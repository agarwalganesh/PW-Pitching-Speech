# Counselor Pitching Platform 🎓

A comprehensive, production-ready web application for educational institutes where counselors pitch 30+ exam verticals to prospective students and parents, manage leads in a CRM pipeline, benchmark market competition, showcase verified topper rankers, and track admissions conversions.

---

## 🌟 Key Features

1. **Complete 30 Exam Verticals Database**:
   - Covers AE/JE, Banking, Bihar Exams, CA, Commerce, Defence, Foundation, GATE, IIT-JEE, Law, NEET, Nursing Exams, Pharma, Pre-Foundation, State Board, State PSC, UGC-NET, Vernacular, CS, CSIR NET, IIT JAM, Design, IELTS, MBA, ACCA, CUET PG, NEET PG, UPSC, SSC & Railway, and Teaching.
   - Comprehensive metadata: Primary/secondary exams, career outcomes with packages, average fees, No-Cost EMI options, success rates, duration, and USPs.

2. **8 Academic Departments Mapping**:
   - Engineering, Medical, Commerce & Finance, Government Jobs, Research & Academic, Professional Courses, Language & International, and Board & Foundation.

3. **Interactive Pitch Builder Wizard (Flow 1 & Section 9)**:
   - 4-step wizard auto-populating structured Section 9 templates in **Hinglish**, **English**, and **Hindi**.
   - Embeds top 2–3 recent toppers, career CTC packages, dynamic scholarship discounts, and 0% EMI schedules.
   - **Export to PDF** with institute watermark + 1-click **WhatsApp direct sharing**.

4. **AI Student Vertical Match Engine**:
   - 4-dimension matcher evaluating student stream, current grade/class, target career goals, and budget to recommend the highest-probability vertical.

5. **Topper Wall of Fame (Section 5.4 & Flow 2)**:
   - 90+ verified All-India rankers with batch details, placement packages, and video testimonial modal playback.
   - Admin flow for adding and featuring new rankers.

6. **Market Competition & SWOT Matrix (Section 5.5)**:
   - Side-by-side benchmark matrix comparing PW vs legacy competitors (Allen, FIITJEE, Aakash, Vision IAS).
   - Exploitation points (batch size, fees, 24/7 doubt resolution) and interactive charts.

7. **Admissions CRM Pipeline (Flow 3)**:
   - 5-stage conversion funnel: `New` $\rightarrow$ `Contacted` $\rightarrow$ `Interested` $\rightarrow$ `Enrolled` $\rightarrow$ `Lost`.
   - Counselor assignment, call notes, and follow-up scheduler.

8. **Executive Reports & Analytics (Section 5.7)**:
   - Real-time Recharts visualizations: Counselor conversion ranking, vertical demand volume, department revenue, and funnel flow.

9. **Role-Based Access & 1-Click Evaluation Personas**:
   - Super Admin (`admin@pw.institute`)
   - Department Head (`eng.head@pw.institute`, `med.head@pw.institute`, etc.)
   - Senior Counselors (`rajesh.kumar@pw.institute`, `priya.sharma@pw.institute`, `sneha.singh@pw.institute`, etc.)
   - Interactive Role Switcher in header for instantaneous persona toggling without logging in and out.

---

## 🛠️ Technology Stack

- **Frontend**: React 18 + Vite, Tailwind CSS, Lucide React, Recharts, HTML2Canvas & jsPDF, Canvas-Confetti.
- **Backend**: Node.js + Express, JSON Web Tokens (JWT), bcryptjs, Morgan, Helmet, CORS.
- **Database**: Relational Database Engine with instant SQLite / file persistence and PostgreSQL migration script (`database/schema.sql`).
- **Seed Data**: Pre-loaded with all 30 Verticals, 8 Departments, 90+ Toppers, Sample Counselors, Competitor benchmarks, and active Leads.

---

## 🚀 Quickstart Guide

### 1. Install Dependencies
From the root directory:
```bash
# Install root, server, and client packages
npm run install-all
```

### 2. Start the Application
You can run both the backend server and frontend development server concurrently:
```bash
npm run dev
```

Or run them individually in separate terminals:
```bash
# Terminal 1: Backend Server (runs on http://localhost:5000)
npm run server

# Terminal 2: Frontend Client (runs on http://localhost:5173)
npm run client
```

### 3. Open in Browser
Visit **`http://localhost:5173`** in your browser.

- **Default Test Password**: `Password@123`
- Or simply use the **1-Click Test Persona** buttons on the login screen to sign in as Super Admin, Engineering Dept Head, or Lead Counselor Rajesh Kumar!

---

## 📁 Repository Structure

```
PW/
├── database/
│   └── schema.sql                   # Complete PostgreSQL DDL schema with indexes
├── docs/
│   ├── ARCHITECTURE_ANSWERS.md      # Answers to Section 14 Questions 1-10
│   └── API_DOCUMENTATION.md         # Full REST API endpoints specification
├── server/
│   ├── src/
│   │   ├── controllers/             # Express controllers for all modules
│   │   ├── middleware/              # JWT auth and RBAC role checks
│   │   ├── models/                  # Database store, schema init, & seed datasets
│   │   ├── routes/                  # RESTful API router matching Section 8
│   │   ├── services/                # Pitch generator, AI recommender, share formatters
│   │   ├── app.js & server.js       # Express application entry points
│   ├── package.json
├── client/
│   ├── src/
│   │   ├── components/              # Pitch builder wizard, toppers, CRM modals, etc.
│   │   ├── context/                 # AuthContext & ToastContext
│   │   ├── pages/                   # All 12 key platform views
│   │   ├── services/                # API client SDK
│   │   ├── App.jsx & main.jsx
│   │   └── index.css                # Tailwind CSS & design tokens
│   ├── package.json
│   └── vite.config.js
├── package.json                     # Monorepo runner
└── README.md
```

---

## 📋 Pre-Configured Test Credentials

| Persona | Role | Email | Password |
|---|---|---|---|
| **Dr. Alok Nath** | Super Admin | `admin@pw.institute` | `Password@123` |
| **Prof. Sandeep Bansal** | Dept Head (Engineering) | `eng.head@pw.institute` | `Password@123` |
| **Dr. Vandana Rao** | Dept Head (Medical) | `med.head@pw.institute` | `Password@123` |
| **Rajesh Kumar** | Lead Counselor (Engineering) | `rajesh.kumar@pw.institute` | `Password@123` |
| **Priya Sharma** | Senior Counselor (Medical) | `priya.sharma@pw.institute` | `Password@123` |
| **Sneha Singh** | Senior Counselor (Govt Jobs) | `sneha.singh@pw.institute` | `Password@123` |
| **Amit Verma** | Senior Counselor (Commerce) | `amit.verma@pw.institute` | `Password@123` |