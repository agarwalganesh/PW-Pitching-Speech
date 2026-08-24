import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Layers,
  Search,
  Filter,
  Sparkles,
  Award,
  BarChart3,
  Calculator,
  Plus,
  Scale,
  Target,
  Flame,
  Radio,
  BookOpen
} from 'lucide-react';
import { PWBatchCard } from '../components/pw/PWBatchCard';
import { PWComparisonModal } from '../components/pw/PWComparisonModal';
import { PWRecommendationWidget } from '../components/pw/PWRecommendationWidget';
import { PWScholarshipCalculator } from '../components/pw/PWScholarshipCalculator';
import { PWCompetitiveAnalysis } from '../components/pw/PWCompetitiveAnalysis';
import { AddEditPWBatchModal } from '../components/pw/AddEditPWBatchModal';

export function PWBatchesPage() {
  const { user } = useAuth();
  const [batches, setBatches] = useState([]);
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' | 'recommend' | 'scholarship' | 'analytics'
  const [search, setSearch] = useState('');
  const [examFilter, setExamFilter] = useState('all');
  const [classFilter, setClassFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  // Modals state
  const [selectedBatchForCompare, setSelectedBatchForCompare] = useState(null);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const isAdmin = user?.role === 'super_admin' || user?.role === 'dept_head';

  useEffect(() => {
    async function loadBatches() {
      setLoading(true);
      try {
        const res = await api.getPWBatches({
          exam: examFilter,
          target_class: classFilter,
          search
        });
        setBatches(res.batches || []);
      } catch (err) {
        console.error('Failed to load PW batches', err);
      } finally {
        setLoading(false);
      }
    }
    loadBatches();
  }, [examFilter, classFilter, search]);

  const handleOpenComparison = (batch) => {
    setSelectedBatchForCompare(batch);
    setIsCompareModalOpen(true);
  };

  const exams = ['all', 'JEE', 'NEET', 'GATE', 'UPSC', 'Banking', 'SSC', 'CA', 'CUET', 'NDA', 'Teaching', 'Foundation'];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Physics Wallah (PW) Competitor Intelligence
            </h1>
            <span className="px-3 py-0.5 rounded-full bg-orange-100 text-orange-800 font-black text-xs">
              22 PW Batches Database
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Complete competitor reference data, PWSAT scholarship calculator, decision recommendation guide, and counselor pitch counter-strategies.
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-md shadow-orange-500/20 flex items-center gap-1.5 self-start md:self-auto transition-transform transform active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add PW Competitor Batch</span>
          </button>
        )}
      </div>

      {/* Navigation Module Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto custom-scrollbar">
        <button
          onClick={() => setActiveTab('directory')}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-black transition-all ${
            activeTab === 'directory'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Layers className="w-4 h-4 text-orange-400" />
          <span>All 22 PW Batches Directory</span>
        </button>

        <button
          onClick={() => setActiveTab('recommend')}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-black transition-all ${
            activeTab === 'recommend'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Target className="w-4 h-4 text-orange-400" />
          <span>Batch Selection Guide (Section 5)</span>
        </button>

        <button
          onClick={() => setActiveTab('scholarship')}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-black transition-all ${
            activeTab === 'scholarship'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Calculator className="w-4 h-4 text-orange-400" />
          <span>PWSAT Scholarship Calculator (Section 3)</span>
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-black transition-all ${
            activeTab === 'analytics'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <BarChart3 className="w-4 h-4 text-orange-400" />
          <span>Competitive Analytics (Section 9)</span>
        </button>
      </div>

      {/* TAB 1: ALL 22 PW BATCHES DIRECTORY */}
      {activeTab === 'directory' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Filters Bar */}
          <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="relative sm:col-span-2">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search PW batch name, target exam, teachers, or features..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 font-medium"
                />
              </div>

              <div>
                <select
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                  className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white font-medium"
                >
                  <option value="all">All Target Classes</option>
                  <option value="9th">Class 9th-10th</option>
                  <option value="11th">Class 11th</option>
                  <option value="12th">Class 12th</option>
                  <option value="Dropper">Droppers / Repeaters</option>
                  <option value="Graduate">Graduates / B.Tech</option>
                </select>
              </div>
            </div>

            {/* Exam Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar pb-1 pt-1">
              {exams.map((ex) => (
                <button
                  key={ex}
                  onClick={() => setExamFilter(ex)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    examFilter === ex
                      ? 'bg-orange-500 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {ex === 'all' ? 'All Exams' : ex}
                </button>
              ))}
            </div>
          </div>

          {/* Batches Grid */}
          {loading ? (
            <div className="text-center py-16">
              <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs text-slate-400 font-bold mt-2">Loading PW batches...</p>
            </div>
          ) : batches.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200">
              <Layers className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <h4 className="text-sm font-bold text-slate-800">No PW Batches Matched</h4>
              <p className="text-xs text-slate-400 mt-1">Try modifying your exam or class filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {batches.map((batch) => (
                <PWBatchCard
                  key={batch.batch_id}
                  batch={batch}
                  onOpenComparison={handleOpenComparison}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: RECOMMENDATION GUIDE */}
      {activeTab === 'recommend' && (
        <div className="animate-in fade-in duration-200">
          <PWRecommendationWidget />
        </div>
      )}

      {/* TAB 3: SCHOLARSHIP CALCULATOR */}
      {activeTab === 'scholarship' && (
        <div className="animate-in fade-in duration-200">
          <PWScholarshipCalculator />
        </div>
      )}

      {/* TAB 4: COMPETITIVE ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="animate-in fade-in duration-200">
          <PWCompetitiveAnalysis />
        </div>
      )}

      {/* Modals */}
      {isCompareModalOpen && (
        <PWComparisonModal
          isOpen={isCompareModalOpen}
          onClose={() => setIsCompareModalOpen(false)}
          pwBatch={selectedBatchForCompare}
        />
      )}

      {isAddModalOpen && (
        <AddEditPWBatchModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onBatchSaved={(newBatch) => setBatches((prev) => [newBatch, ...prev])}
        />
      )}
    </div>
  );
}
