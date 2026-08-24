-- ============================================================================
-- SECTION 13: SAMPLE SQL QUERIES FOR PHYSICS WALLAH (PW) MODULE
-- ============================================================================

-- 1. Get all PW batches for JEE preparation
SELECT 
    batch_id, 
    batch_name, 
    target_exam, 
    target_class, 
    duration, 
    discounted_fees, 
    teacher_names
FROM pw_batches
WHERE target_exam ILIKE '%JEE%' AND is_active = TRUE
ORDER BY discounted_fees ASC;

-- 2. Get cheapest PW batch for 12th class
SELECT 
    batch_id, 
    batch_name, 
    target_exam, 
    target_class, 
    discounted_fees, 
    original_fees
FROM pw_batches
WHERE (target_class ILIKE '%12%' OR target_class ILIKE '%12th%') AND is_active = TRUE
ORDER BY discounted_fees ASC
LIMIT 1;

-- 3. Find PW batch matching student's budget (e.g. Budget <= ₹5,000)
SELECT 
    batch_id, 
    batch_name, 
    target_exam, 
    discounted_fees, 
    duration, 
    mode
FROM pw_batches
WHERE discounted_fees <= 5000 AND is_active = TRUE
ORDER BY discounted_fees ASC;

-- 4. Compare your IIT-JEE vertical with PW Lakshya
SELECT 
    v.vertical_name AS institute_vertical,
    v.base_fee AS institute_fee,
    v.success_rate_percentage AS institute_success_rate,
    pw.batch_name AS pw_batch,
    pw.discounted_fees AS pw_discounted_fee,
    pw.success_rate AS pw_success_rate,
    (v.base_fee - pw.discounted_fees) AS fee_difference,
    m.comparison_notes
FROM verticals v
JOIN pw_competitor_mapping m ON v.id = m.vertical_id
JOIN pw_batches pw ON m.pw_batch_id = pw.batch_id
WHERE v.id = 'vert-iitjee' AND pw.batch_id = 'pw-lakshya-jee';

-- 5. Calculate price difference between your institute and PW across all mapped streams
SELECT 
    v.vertical_name,
    v.base_fee AS our_fee,
    pw.batch_name AS pw_competitor_batch,
    pw.discounted_fees AS pw_fee,
    (v.base_fee - pw.discounted_fees) AS fee_delta,
    CASE 
        WHEN v.base_fee <= pw.discounted_fees THEN 'Our Institute is Lower'
        ELSE 'PW is Lower (Mass Broadcast)'
    END AS price_advantage_category
FROM verticals v
JOIN pw_competitor_mapping m ON v.id = m.vertical_id
JOIN pw_batches pw ON m.pw_batch_id = pw.batch_id
ORDER BY fee_delta DESC;

-- 6. Get PW teachers who teach a specific subject (e.g. Physics / Mechanics)
SELECT DISTINCT 
    s.teacher_name, 
    s.subject_name, 
    b.batch_name, 
    b.target_exam
FROM pw_batch_subjects s
JOIN pw_batches b ON s.batch_id = b.batch_id
WHERE s.subject_name ILIKE '%Physics%' OR s.subject_name ILIKE '%Theory%'
ORDER BY s.teacher_name ASC;

-- 7. Find PW batches with highest success rate
SELECT 
    batch_id, 
    batch_name, 
    target_exam, 
    success_rate, 
    last_year_toppers
FROM pw_batches
WHERE is_active = TRUE
ORDER BY success_rate DESC
LIMIT 5;

-- 8. Get PW batches launching next month (e.g. between May and July)
SELECT 
    batch_id, 
    batch_name, 
    start_date, 
    end_date, 
    duration, 
    discounted_fees
FROM pw_batches
WHERE start_date >= CURRENT_DATE 
   OR start_date BETWEEN '2025-05-01' AND '2025-07-31'
ORDER BY start_date ASC;

-- 9. Count PW batches by target exam category
SELECT 
    CASE 
        WHEN target_exam ILIKE '%JEE%' THEN 'IIT-JEE'
        WHEN target_exam ILIKE '%NEET%' THEN 'NEET UG'
        WHEN target_exam ILIKE '%UPSC%' THEN 'UPSC Civil Services'
        WHEN target_exam ILIKE '%GATE%' THEN 'GATE / ESE'
        WHEN target_exam ILIKE '%BANK%' THEN 'Banking'
        WHEN target_exam ILIKE '%SSC%' THEN 'SSC & Railways'
        WHEN target_exam ILIKE '%CA%' THEN 'Chartered Accountancy'
        WHEN target_exam ILIKE '%CUET%' THEN 'CUET UG/PG'
        WHEN target_exam ILIKE '%DEFENCE%' OR target_exam ILIKE '%NDA%' OR target_exam ILIKE '%CDS%' THEN 'Defence'
        WHEN target_exam ILIKE '%TEACH%' OR target_exam ILIKE '%TET%' THEN 'Teaching'
        ELSE 'Foundation / School'
    END AS exam_category,
    COUNT(*) AS total_batches,
    MIN(discounted_fees) AS starting_fee,
    MAX(discounted_fees) AS max_fee,
    ROUND(AVG(discounted_fees), 2) AS average_fee
FROM pw_batches
GROUP BY 1
ORDER BY total_batches DESC;

-- 10. Get PW scholarship details for a specific batch (e.g. Lakshya JEE)
SELECT 
    b.batch_name,
    b.original_fees,
    b.discounted_fees,
    b.scholarship_range,
    st.test_name,
    st.discount_range,
    st.test_pattern,
    ROUND(b.original_fees * 0.25, 2) AS min_scholarship_discount_25_pct,
    ROUND(b.original_fees * 0.75, 2) AS max_scholarship_discount_75_pct,
    ROUND(b.original_fees * 0.25, 2) AS fee_at_75_pct_scholarship
FROM pw_batches b
CROSS JOIN pw_scholarship_tests st
WHERE b.batch_id = 'pw-lakshya-jee';
