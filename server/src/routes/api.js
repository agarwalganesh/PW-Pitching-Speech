const express = require('express');
const router = express.Router();

const { authenticateToken, requireRole } = require('../middleware/auth');
const authController = require('../controllers/authController');
const departmentController = require('../controllers/departmentController');
const verticalController = require('../controllers/verticalController');
const counselorController = require('../controllers/counselorController');
const topperController = require('../controllers/topperController');
const pitchController = require('../controllers/pitchController');
const leadController = require('../controllers/leadController');
const marketController = require('../controllers/marketController');
const reportController = require('../controllers/reportController');
const pwController = require('../controllers/pwController');
const recommendationController = require('../controllers/recommendationController');

// 1. AUTH ROUTES
router.post('/auth/login', authController.login);
router.get('/auth/me', authenticateToken, authController.getMe);
router.get('/auth/demo-users', authController.getDemoUsers);

// 2. DEPARTMENTS
router.get('/departments', departmentController.getAllDepartments);
router.get('/departments/:id', departmentController.getDepartmentById);

// 3. VERTICALS (ALL 30)
router.get('/verticals', verticalController.getAllVerticals);
router.get('/verticals/:id', verticalController.getVerticalById);
router.get('/verticals/:id/pitch-preview', verticalController.getVerticalPitchPreview);
router.post('/verticals/recommend', verticalController.recommend);
router.post('/verticals', authenticateToken, requireRole(['super_admin']), verticalController.createVertical);
router.put('/verticals/:id', authenticateToken, requireRole(['super_admin', 'dept_head']), verticalController.updateVertical);
router.delete('/verticals/:id', authenticateToken, requireRole(['super_admin']), verticalController.deleteVertical);

// 4. COUNSELORS
router.get('/counselors', counselorController.getAllCounselors);
router.get('/counselors/:id', counselorController.getCounselorById);
router.post('/counselors/assign-vertical', authenticateToken, requireRole(['super_admin', 'dept_head']), counselorController.assignVerticals);

// 5. TOPPERS
router.get('/toppers', topperController.getAllToppers);
router.get('/toppers/:id', topperController.getTopperById);
router.post('/toppers', authenticateToken, requireRole(['super_admin', 'dept_head']), topperController.addTopper);
router.put('/toppers/:id', authenticateToken, requireRole(['super_admin', 'dept_head']), topperController.updateTopper);
router.delete('/toppers/:id', authenticateToken, requireRole(['super_admin']), topperController.deleteTopper);

// 6. PITCHES
router.get('/pitches', authenticateToken, pitchController.getAllPitches);
router.get('/pitches/:id', pitchController.getPitchById); // Public/Student accessible view
router.post('/pitches', authenticateToken, pitchController.createPitch);
router.put('/pitches/:id', authenticateToken, pitchController.updatePitchStatus);
router.post('/pitches/:id/share', authenticateToken, pitchController.sharePitch);

// 7. LEADS (CRM)
router.get('/leads', authenticateToken, leadController.getAllLeads);
router.get('/leads/:id', authenticateToken, leadController.getLeadById);
router.post('/leads', authenticateToken, leadController.createLead);
router.put('/leads/:id', authenticateToken, leadController.updateLead);
router.delete('/leads/:id', authenticateToken, leadController.deleteLead);

// 8. MARKET & COMPETITORS
router.get('/market/competitors', marketController.getCompetitors);
router.get('/market/analysis', marketController.getMarketAnalysis);

// 9. REPORTS & ANALYTICS
router.get('/reports/dashboard-stats', authenticateToken, reportController.getDashboardStats);
router.get('/reports/counselor-performance', authenticateToken, reportController.getCounselorPerformance);
router.get('/reports/vertical-conversion', authenticateToken, reportController.getVerticalConversion);
router.get('/reports/department-revenue', authenticateToken, reportController.getDepartmentRevenue);
router.get('/reports/lead-funnel', authenticateToken, reportController.getLeadFunnel);

// 10. PHYSICS WALLAH (PW) BATCHES & BENCHMARKING MODULE (Section 7)
router.get('/pw-batches', pwController.getAllPWBatches);
router.get('/pw-batches/filter', pwController.getAllPWBatches);
router.get('/pw-batches/:id', pwController.getPWBatchById);
router.post('/pw-batches', authenticateToken, requireRole(['super_admin', 'dept_head']), pwController.createPWBatch);
router.put('/pw-batches/:id', authenticateToken, requireRole(['super_admin', 'dept_head']), pwController.updatePWBatch);
router.delete('/pw-batches/:id', authenticateToken, requireRole(['super_admin']), pwController.deletePWBatch);

// PW Scholarship
router.get('/pw-scholarship/info', pwController.getPWScholarshipInfo);
router.post('/pw-scholarship/check-eligibility', pwController.checkPWScholarshipEligibility);

// PW Comparison & Pitch Templates
router.get('/pw-comparison/:vertical_id', pwController.getPWComparison);
router.post('/pw-comparison/calculate-advantage', pwController.calculateAdvantage);

// PW Recommendation
router.post('/pw-recommend', pwController.recommendBatch);
router.get('/pw-recommend/quick', pwController.quickRecommend);

// PW Analytics
router.get('/pw-analytics', pwController.getPWAnalytics);

// 11. AI COUNSELLOR RECOMMENDATION & PITCHING ENGINE (35-Section Master Prompt)
router.post('/recommendations/analyze', recommendationController.analyzeStudentRequirements);
router.post('/recommendations/direct-fit', recommendationController.evaluateDirectVerticalFit);
router.post('/recommendations/compare', recommendationController.compareVerticals);
router.post('/recommendations/pitch', recommendationController.generatePitch);
router.post('/recommendations/objections', recommendationController.generateObjections);
router.post('/recommendations/save-pitch', authenticateToken, recommendationController.savePitchHistory);
router.get('/recommendations/pitch-history', authenticateToken, recommendationController.getPitchHistory);
router.post('/admin/data-import', authenticateToken, requireRole(['super_admin']), recommendationController.importData);

module.exports = router;
