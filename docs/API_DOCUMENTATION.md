# API Documentation - Counselor Pitching Platform

The backend provides a RESTful JSON API compliant with the Section 8 specification. Base URL: `http://localhost:5000/api`

---

## 1. Authentication & Users

### `POST /api/auth/login`
Authenticates a user with email and password. Returns JWT token and role profile.
- **Request Body**:
  ```json
  {
    "email": "rajesh.kumar@pw.institute",
    "password": "Password@123"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Login successful",
    "token": "eyJhbGciOi...",
    "user": {
      "id": "user-coun-rajesh",
      "name": "Rajesh Kumar",
      "email": "rajesh.kumar@pw.institute",
      "role": "counselor",
      "department_name": "Engineering Department"
    }
  }
  ```

### `GET /api/auth/me`
Returns current authenticated user details. (Requires `Authorization: Bearer <token>`)

### `GET /api/auth/demo-users`
Returns all test personas across roles for 1-click evaluation.

---

## 2. Verticals (All 30 Categories)

### `GET /api/verticals`
Retrieves all active verticals with optional query filters.
- **Query Params**:
  - `category`: `Engineering` | `Medical` | `Commerce` | `Govt_Job` | `Research` | `Foundation` | `Language` | `Professional` | `all`
  - `department`: `dept-eng` | `dept-med` | `dept-govt` | ...
  - `search`: string
  - `sortBy`: `name` | `success_rate` | `fees` | `demand`
- **Response**:
  ```json
  {
    "total": 30,
    "verticals": [
      {
        "id": "vert-iitjee",
        "vertical_code": "iit-jee",
        "vertical_name": "IIT-JEE (Main & Advanced)",
        "category_type": "Engineering",
        "base_fee": 98000,
        "success_rate_percentage": 91.8,
        "primary_exams": ["JEE Main (Session 1 & 2)", "JEE Advanced"],
        "topper_count": 3
      }
    ]
  }
  ```

### `GET /api/verticals/:id`
Returns complete vertical deep-dive including mapped toppers, competitor benchmarks, and SWOT analysis.

### `GET /api/verticals/:id/pitch-preview`
Auto-generates the Section 9 structured pitch sections (Hinglish/English/Hindi) based on student parameters.

### `POST /api/verticals/recommend`
AI Student Match endpoint.
- **Request Body**:
  ```json
  {
    "stream": "PCM / Engineering",
    "educationLevel": "Class 11 / 12",
    "targetGoal": "Top Tier College Admission",
    "budget": 80000
  }
  ```

---

## 3. Pitches

### `GET /api/pitches`
Returns pitches filtered by counselor, status, or search query.

### `POST /api/pitches`
Creates and stores a customized pitch proposal.
- **Request Body**:
  ```json
  {
    "vertical_id": "vert-iitjee",
    "student_name": "Aarav Sharma",
    "parent_name": "Mahesh Sharma",
    "contact": "+91 98123 45678",
    "current_grade": "Class 11 (PCM)",
    "language": "hinglish",
    "fee_quoted": 83300,
    "scholarship_percentage": 15,
    "follow_up_date": "2026-08-25T00:00:00.000Z",
    "pitch_content": { ... }
  }
  ```

### `PUT /api/pitches/:id`
Updates pitch status (`Presented`, `Sent_WhatsApp`, `Converted`, `Follow_Up_Scheduled`, `Declined`).

### `POST /api/pitches/:id/share`
Generates WhatsApp direct share deep-link with pre-formatted message.

---

## 4. Leads (CRM)

### `GET /api/leads`
Lists all prospective admissions leads. Supports `status`, `counselor_id`, and `search`.

### `POST /api/leads`
Captures new admissions lead inquiry into pipeline.

### `PUT /api/leads/:id`
Updates lead stage (`New` $\rightarrow$ `Contacted` $\rightarrow$ `Interested` $\rightarrow$ `Enrolled` $\rightarrow$ `Lost`).

---

## 5. Toppers Showcase

### `GET /api/toppers`
Retrieves topper profiles with filters for `vertical_id`, `year`, `featured`, and `search`.

### `POST /api/toppers`
(Super Admin / Dept Head) Adds a verified ranker with photo, video testimonial, and placement details.

---

## 6. Reports & Analytics

### `GET /api/reports/dashboard-stats`
Dashboard summary counters (Total Verticals, Counselors, Leads, Pitches, Revenue, Conversion %).

### `GET /api/reports/counselor-performance`
Counselor leaderboard with student counts, pitches presented, and conversion rates.

### `GET /api/reports/vertical-conversion`
Vertical-wise lead volume, confirmed enrollments, and gross revenue.

### `GET /api/reports/department-revenue`
Department-level enrollment and revenue distribution.

### `GET /api/reports/lead-funnel`
5-stage lead conversion funnel data for chart rendering.
