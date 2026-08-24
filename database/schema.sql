-- ============================================================
-- COUNSELOR PITCHING PLATFORM - DATABASE SCHEMA
-- Compatible with PostgreSQL & SQLite relational models
-- ============================================================

-- 1. DEPARTMENTS
CREATE TABLE IF NOT EXISTS departments (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL UNIQUE,
    description TEXT,
    head_user_id VARCHAR(50),
    icon VARCHAR(50) DEFAULT 'Building',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. USERS
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('super_admin', 'dept_head', 'counselor', 'student_parent')),
    department_id VARCHAR(50) REFERENCES departments(id) ON DELETE SET NULL,
    phone VARCHAR(30),
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. VERTICALS (ALL 30 CATEGORIES)
CREATE TABLE IF NOT EXISTS verticals (
    id VARCHAR(50) PRIMARY KEY,
    vertical_code VARCHAR(100) NOT NULL UNIQUE,
    vertical_name VARCHAR(150) NOT NULL,
    category_type VARCHAR(100) NOT NULL CHECK (category_type IN (
        'Engineering', 'Medical', 'Commerce', 'Govt_Job', 
        'Research', 'Foundation', 'Language', 'Professional'
    )),
    target_audience TEXT NOT NULL,
    primary_exams TEXT NOT NULL,          -- JSON or CSV
    secondary_exams TEXT,                -- JSON or CSV
    career_outcomes TEXT NOT NULL,       -- JSON or formatted text with package details
    avg_fees_range VARCHAR(100) NOT NULL,
    base_fee NUMERIC(12, 2) DEFAULT 0.00,
    emi_available BOOLEAN DEFAULT TRUE,
    emi_months INTEGER DEFAULT 6,
    emi_monthly_amount NUMERIC(10, 2) DEFAULT 0.00,
    market_demand VARCHAR(20) DEFAULT 'High' CHECK (market_demand IN ('Very High', 'High', 'Medium', 'Low')),
    competition_level VARCHAR(20) DEFAULT 'High' CHECK (competition_level IN ('Very High', 'High', 'Medium', 'Low')),
    success_rate_percentage NUMERIC(5, 2) NOT NULL DEFAULT 85.0,
    duration_months INTEGER NOT NULL DEFAULT 12,
    batch_size_avg INTEGER DEFAULT 45,
    usps TEXT,                           -- JSON array of unique selling propositions
    department_ids TEXT NOT NULL,        -- JSON array of mapped department IDs
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. VERTICAL TOPPERS
CREATE TABLE IF NOT EXISTS vertical_toppers (
    id VARCHAR(50) PRIMARY KEY,
    vertical_id VARCHAR(50) NOT NULL REFERENCES verticals(id) ON DELETE CASCADE,
    student_name VARCHAR(150) NOT NULL,
    rank VARCHAR(100) NOT NULL,
    exam_name VARCHAR(150) NOT NULL,
    batch_name VARCHAR(150) NOT NULL,
    year INTEGER NOT NULL,
    photo_url TEXT,
    video_url TEXT,
    testimonial TEXT,
    college_placed VARCHAR(200),
    salary_package VARCHAR(100),
    score_details VARCHAR(100),
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. COUNSELORS PROFILE
CREATE TABLE IF NOT EXISTS counselors (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    department_id VARCHAR(50) NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
    expertise_level VARCHAR(50) DEFAULT 'Senior' CHECK (expertise_level IN ('Junior', 'Mid-Level', 'Senior', 'Lead Specialist')),
    students_handled INTEGER DEFAULT 0,
    success_stories INTEGER DEFAULT 0,
    conversion_rate NUMERIC(5, 2) DEFAULT 75.0,
    rating NUMERIC(3, 2) DEFAULT 4.8,
    assigned_verticals TEXT NOT NULL,    -- JSON Array of vertical IDs
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. COUNSELOR VERTICAL MAPPING (Explicit Relation)
CREATE TABLE IF NOT EXISTS counselor_vertical_mapping (
    id VARCHAR(50) PRIMARY KEY,
    counselor_id VARCHAR(50) NOT NULL REFERENCES counselors(id) ON DELETE CASCADE,
    vertical_id VARCHAR(50) NOT NULL REFERENCES verticals(id) ON DELETE CASCADE,
    expertise_level VARCHAR(50) DEFAULT 'Proficient',
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(counselor_id, vertical_id)
);

-- 7. LEADS (CRM)
CREATE TABLE IF NOT EXISTS leads (
    id VARCHAR(50) PRIMARY KEY,
    student_name VARCHAR(150) NOT NULL,
    parent_name VARCHAR(150) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    email VARCHAR(150),
    current_grade VARCHAR(100),
    school_college VARCHAR(200),
    city VARCHAR(100),
    interested_vertical_id VARCHAR(50) REFERENCES verticals(id) ON DELETE SET NULL,
    source VARCHAR(100) DEFAULT 'Direct Walk-in',
    status VARCHAR(50) DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Interested', 'Enrolled', 'Lost')),
    assigned_counselor_id VARCHAR(50) REFERENCES counselors(id) ON DELETE SET NULL,
    estimated_budget NUMERIC(10, 2),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. PITCHES
CREATE TABLE IF NOT EXISTS pitches (
    id VARCHAR(50) PRIMARY KEY,
    counselor_id VARCHAR(50) NOT NULL REFERENCES counselors(id) ON DELETE CASCADE,
    vertical_id VARCHAR(50) NOT NULL REFERENCES verticals(id) ON DELETE CASCADE,
    lead_id VARCHAR(50) REFERENCES leads(id) ON DELETE SET NULL,
    student_name VARCHAR(150) NOT NULL,
    parent_name VARCHAR(150) NOT NULL,
    contact VARCHAR(30) NOT NULL,
    email VARCHAR(150),
    current_grade VARCHAR(100),
    language VARCHAR(20) DEFAULT 'hinglish' CHECK (language IN ('english', 'hindi', 'hinglish')),
    pitch_content TEXT NOT NULL,        -- JSON structured object with sections
    custom_notes TEXT,
    fee_quoted NUMERIC(10, 2),
    scholarship_percentage NUMERIC(5, 2) DEFAULT 0.00,
    emi_selected VARCHAR(100),
    status VARCHAR(50) DEFAULT 'Draft' CHECK (status IN ('Draft', 'Presented', 'Sent_WhatsApp', 'Converted', 'Follow_Up_Scheduled', 'Declined')),
    follow_up_date TIMESTAMP,
    pdf_generated_url TEXT,
    shared_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 9. COMPETITORS BENCHMARK
CREATE TABLE IF NOT EXISTS competitors (
    id VARCHAR(50) PRIMARY KEY,
    vertical_id VARCHAR(50) NOT NULL REFERENCES verticals(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    fees VARCHAR(100) NOT NULL,
    toppers TEXT NOT NULL,
    success_rate NUMERIC(5, 2) NOT NULL,
    batch_size VARCHAR(50) DEFAULT '100+ students',
    faculty_reputation VARCHAR(100) DEFAULT 'Average',
    weak_points TEXT NOT NULL,          -- JSON array or bullet points
    strengths TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 10. MARKET ANALYSIS
CREATE TABLE IF NOT EXISTS market_analysis (
    id VARCHAR(50) PRIMARY KEY,
    vertical_id VARCHAR(50) NOT NULL REFERENCES verticals(id) ON DELETE CASCADE,
    year INTEGER NOT NULL,
    total_vacancies VARCHAR(100) NOT NULL,
    applicants_count VARCHAR(100) NOT NULL,
    success_percentage NUMERIC(5, 2) NOT NULL,
    avg_starting_salary VARCHAR(100) NOT NULL,
    industry_growth_rate VARCHAR(50) DEFAULT '14% YoY',
    swot_strengths TEXT,                -- JSON
    swot_weaknesses TEXT,               -- JSON
    swot_opportunities TEXT,            -- JSON
    swot_threats TEXT,                  -- JSON
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 11. PITCH TEMPLATES
CREATE TABLE IF NOT EXISTS pitch_templates (
    id VARCHAR(50) PRIMARY KEY,
    vertical_id VARCHAR(50) NOT NULL REFERENCES verticals(id) ON DELETE CASCADE,
    language VARCHAR(20) DEFAULT 'hinglish',
    greeting_template TEXT NOT NULL,
    exam_overview_template TEXT NOT NULL,
    topper_template TEXT NOT NULL,
    success_rate_template TEXT NOT NULL,
    career_template TEXT NOT NULL,
    fees_template TEXT NOT NULL,
    edge_template TEXT NOT NULL,
    closing_template TEXT NOT NULL,
    full_template TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(vertical_id, language)
);

-- 12. FOLLOW UPS
CREATE TABLE IF NOT EXISTS follow_ups (
    id VARCHAR(50) PRIMARY KEY,
    pitch_id VARCHAR(50) REFERENCES pitches(id) ON DELETE CASCADE,
    lead_id VARCHAR(50) REFERENCES leads(id) ON DELETE CASCADE,
    counselor_id VARCHAR(50) NOT NULL REFERENCES counselors(id) ON DELETE CASCADE,
    follow_up_date TIMESTAMP NOT NULL,
    notes TEXT,
    next_action VARCHAR(150),
    status VARCHAR(50) DEFAULT 'Pending' CHECK (status IN ('Pending', 'Completed', 'Rescheduled', 'Cancelled')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 13. AUDIT LOGS
CREATE TABLE IF NOT EXISTS audit_logs (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id VARCHAR(50),
    details TEXT,
    ip_address VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- INDEXES FOR MAXIMUM QUERY PERFORMANCE
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_department ON users(department_id);

CREATE INDEX IF NOT EXISTS idx_verticals_code ON verticals(vertical_code);
CREATE INDEX IF NOT EXISTS idx_verticals_category ON verticals(category_type);
CREATE INDEX IF NOT EXISTS idx_verticals_active ON verticals(is_active);

CREATE INDEX IF NOT EXISTS idx_toppers_vertical ON vertical_toppers(vertical_id);
CREATE INDEX IF NOT EXISTS idx_toppers_year ON vertical_toppers(year);

CREATE INDEX IF NOT EXISTS idx_counselors_user ON counselors(user_id);
CREATE INDEX IF NOT EXISTS idx_counselors_department ON counselors(department_id);

CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_vertical ON leads(interested_vertical_id);
CREATE INDEX IF NOT EXISTS idx_leads_counselor ON leads(assigned_counselor_id);

CREATE INDEX IF NOT EXISTS idx_pitches_counselor ON pitches(counselor_id);
CREATE INDEX IF NOT EXISTS idx_pitches_vertical ON pitches(vertical_id);
CREATE INDEX IF NOT EXISTS idx_pitches_status ON pitches(status);

CREATE INDEX IF NOT EXISTS idx_competitors_vertical ON competitors(vertical_id);
CREATE INDEX IF NOT EXISTS idx_market_vertical ON market_analysis(vertical_id);
CREATE INDEX IF NOT EXISTS idx_followups_date ON follow_ups(follow_up_date);
