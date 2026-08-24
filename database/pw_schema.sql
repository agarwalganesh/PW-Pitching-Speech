-- ============================================================================
-- PHYSICS WALLAH (PW) COMPETITOR INTELLIGENCE & BENCHMARKING SCHEMA
-- ============================================================================

-- 1. PW Batches Table
CREATE TABLE IF NOT EXISTS pw_batches (
    batch_id VARCHAR(50) PRIMARY KEY,
    batch_name VARCHAR(150) NOT NULL,
    target_exam VARCHAR(100) NOT NULL,
    target_class VARCHAR(50) NOT NULL,
    duration VARCHAR(50) NOT NULL,
    start_date DATE,
    end_date DATE,
    original_fees DECIMAL(10,2) NOT NULL,
    discounted_fees DECIMAL(10,2) NOT NULL,
    scholarship_range VARCHAR(50) DEFAULT '25%-75%',
    language VARCHAR(50) DEFAULT 'Hindi + English',
    mode VARCHAR(50) DEFAULT 'Online + Offline',
    teacher_names JSON,
    description TEXT,
    features JSON,
    last_year_toppers JSON,
    success_rate DECIMAL(5,2) DEFAULT 88.0,
    vertical_id VARCHAR(50) REFERENCES verticals(id),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. PW Batch Subjects Table
CREATE TABLE IF NOT EXISTS pw_batch_subjects (
    id VARCHAR(50) PRIMARY KEY,
    batch_id VARCHAR(50) REFERENCES pw_batches(batch_id) ON DELETE CASCADE,
    subject_name VARCHAR(100) NOT NULL,
    teacher_name VARCHAR(150) NOT NULL,
    total_lectures INT DEFAULT 120,
    total_hours INT DEFAULT 180,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. PW Batch Features Table
CREATE TABLE IF NOT EXISTS pw_batch_features (
    id VARCHAR(50) PRIMARY KEY,
    batch_id VARCHAR(50) REFERENCES pw_batches(batch_id) ON DELETE CASCADE,
    feature_name VARCHAR(150) NOT NULL,
    feature_description TEXT
);

-- 4. PW Competitor Mapping Table
CREATE TABLE IF NOT EXISTS pw_competitor_mapping (
    id VARCHAR(50) PRIMARY KEY,
    vertical_id VARCHAR(50) REFERENCES verticals(id) ON DELETE CASCADE,
    pw_batch_id VARCHAR(50) REFERENCES pw_batches(batch_id) ON DELETE CASCADE,
    comparison_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. PW Scholarship Tests Table
CREATE TABLE IF NOT EXISTS pw_scholarship_tests (
    test_id VARCHAR(50) PRIMARY KEY,
    test_name VARCHAR(150) NOT NULL,
    eligibility VARCHAR(255) NOT NULL,
    discount_range VARCHAR(50) DEFAULT '25%-75%',
    valid_duration VARCHAR(50) DEFAULT '1 Year',
    test_pattern VARCHAR(255) DEFAULT 'Online MCQ Test (Physics, Chem, Math/Bio & Mental Ability)',
    how_to_apply TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_pw_batches_exam ON pw_batches(target_exam);
CREATE INDEX IF NOT EXISTS idx_pw_batches_class ON pw_batches(target_class);
CREATE INDEX IF NOT EXISTS idx_pw_batches_vertical ON pw_batches(vertical_id);
CREATE INDEX IF NOT EXISTS idx_pw_mapping_vertical ON pw_competitor_mapping(vertical_id);
