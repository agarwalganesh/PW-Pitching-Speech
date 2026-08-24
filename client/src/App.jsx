import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { AIStudentMatchModal } from './components/recommendation/AIStudentMatchModal';

// Pages
import { Dashboard } from './pages/Dashboard';
import RecommendationStudioPage from './pages/RecommendationStudioPage';
import { VerticalsPage } from './pages/VerticalsPage';
import { VerticalDetailPage } from './pages/VerticalDetailPage';
import { PitchBuilderPage } from './pages/PitchBuilderPage';
import { PitchesListPage } from './pages/PitchesListPage';
import { PitchPublicViewPage } from './pages/PitchPublicViewPage';
import { ToppersPage } from './pages/ToppersPage';
import { MarketAnalysisPage } from './pages/MarketAnalysisPage';
import { LeadManagementPage } from './pages/LeadManagementPage';
import { CounselorManagementPage } from './pages/CounselorManagementPage';
import { DepartmentManagementPage } from './pages/DepartmentManagementPage';
import { ReportsPage } from './pages/ReportsPage';
import { PWBatchesPage } from './pages/PWBatchesPage';
import { PWBatchDetailPage } from './pages/PWBatchDetailPage';
import { Login } from './pages/Login';

function ProtectedLayout({ children, onOpenAiRecommender }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onOpenAiRecommender={onOpenAiRecommender}
        />
        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export function App() {
  const { user, loading } = useAuth();
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-slate-400">Initializing Admissions Platform...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Routes>
        {/* Public Pitch Deck View for Students & Parents */}
        <Route path="/pitch-view/:id" element={<PitchPublicViewPage />} />

        {/* Login */}
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />

        {/* Authenticated Workspace */}
        <Route
          path="/*"
          element={
            user ? (
              <ProtectedLayout onOpenAiRecommender={() => setIsAiModalOpen(true)}>
                <Routes>
                  <Route path="/" element={<Dashboard onOpenAiRecommender={() => setIsAiModalOpen(true)} />} />
                  <Route path="/recommendation-studio" element={<RecommendationStudioPage />} />
                  <Route path="/verticals" element={<VerticalsPage />} />
                  <Route path="/verticals/:id" element={<VerticalDetailPage />} />
                  <Route path="/pitch-builder" element={<PitchBuilderPage />} />
                  <Route path="/pitches" element={<PitchesListPage />} />
                  <Route path="/toppers" element={<ToppersPage />} />
                  <Route path="/market-analysis" element={<MarketAnalysisPage />} />
                  <Route path="/leads" element={<LeadManagementPage />} />
                  <Route path="/counselors" element={<CounselorManagementPage />} />
                  <Route path="/departments" element={<DepartmentManagementPage />} />
                  <Route path="/reports" element={<ReportsPage />} />

                  {/* Physics Wallah (PW) Competitor Intelligence Routes */}
                  <Route path="/pw-batches" element={<PWBatchesPage />} />
                  <Route path="/pw-batches/:id" element={<PWBatchDetailPage />} />

                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </ProtectedLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>

      {/* Global AI Student Matcher Modal */}
      <AIStudentMatchModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
      />
    </>
  );
}
export default App;
