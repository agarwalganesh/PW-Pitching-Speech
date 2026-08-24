import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import {
  ChevronLeft,
  Sparkles,
  Trophy,
  Users,
  Award,
  BookOpen,
  DollarSign,
  Clock,
  CheckCircle2,
  Scale,
  Copy,
  MessageSquareQuote,
  Flame,
  ArrowRight
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { PWComparisonModal } from '../components/pw/PWComparisonModal';

export function PWBatchDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [batch, setBatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    async function loadDetail() {
      try {
        const data = await api.getPWBatchById(id);
        setBatch(data);
      } catch (err) {
        console.error('Failed to load PW batch detail', err);
      } finally {
        setLoading(false);
      }
    }
    loadDetail();
  }, [id]);

  const copyScript = (text) => {
    navigator.clipboard.writeText(text);
    showToast('Objection pitch script copied to clipboard!', 'success');
  };

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-400 font-bold mt-2">Loading PW competitor batch intel...</p>
      </div>
    );
  }

  if (!batch) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 p-8">
        <h3 className="text-base font-bold text-slate-800">PW Batch Not Found</h3>
        <Link to="/pw-batches" className="text-xs font-bold text-orange-600 hover:underline mt-2 inline-block">
          Return to PW Batches Directory
        </Link>
      </div>
    );
  }

  const teachers = Array.isArray(batch.teacher_names) ? batch.teacher_names : [];
  const features = Array.isArray(batch.features) ? batch.features : [];
  const toppers = Array.isArray(batch.last_year_toppers) ? batch.last_year_toppers : [];
  const subjects = batch.subjects || [];
  const templates = batch.pitch_templates;
  const mappedVertical = batch.institute_vertical;

  return (
    <div className="space-y-6">
      {/* Back breadcrumb */}
      <button
        onClick={() => navigate('/pw-batches')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back to All 22 PW Batches</span>
      </button>

      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-orange-950 to-slate-900 text-white p-6 lg:p-8 shadow-xl border border-orange-900/40">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-black border border-orange-400/20">
                PW Competitor Intel Reference
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-extrabold border border-emerald-400/20">
                {batch.success_rate || 88}% Estimated Selection
              </span>
            </div>

            <h1 className="text-2xl lg:text-4xl font-black tracking-tight">{batch.batch_name}</h1>
            <p className="text-slate-300 text-xs lg:text-sm leading-relaxed">{batch.description}</p>

            <div className="flex flex-wrap items-center gap-4 text-xs pt-2">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">PW Net Fee</span>
                <span className="text-xl font-black text-orange-400">₹{batch.discounted_fees?.toLocaleString('en-IN')}</span>
              </div>
              <div className="border-l border-slate-700 pl-4">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Target Exam</span>
                <span className="text-sm font-bold text-white">{batch.target_exam}</span>
              </div>
              <div className="border-l border-slate-700 pl-4">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Target Class</span>
                <span className="text-sm font-bold text-white">{batch.target_class}</span>
              </div>
              <div className="border-l border-slate-700 pl-4">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Duration</span>
                <span className="text-sm font-bold text-white">{batch.duration}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="shrink-0 space-y-2.5">
            <button
              onClick={() => setIsCompareModalOpen(true)}
              className="w-full px-6 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs shadow-xl shadow-orange-500/30 flex items-center justify-center gap-2 transition-transform transform active:scale-95"
            >
              <Scale className="w-4 h-4" />
              <span>Compare with Our Vertical</span>
            </button>

            {mappedVertical && (
              <Link
                to={`/pitch-builder?verticalId=${mappedVertical.id}`}
                className="w-full px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs backdrop-blur-md border border-white/15 flex items-center justify-center gap-1.5 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Launch Pitch for Our Stream</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Grid: Teachers, Features, Subjects & Toppers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Teachers Panel */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-black text-base text-slate-900 tracking-tight flex items-center gap-2">
            <Users className="w-4 h-4 text-orange-500" />
            <span>Faculty Panel ({teachers.length})</span>
          </h3>
          <p className="text-xs text-slate-500">Popular faculty instructors conducting live lectures</p>
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            {teachers.map((t, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-700 font-black text-xs flex items-center justify-center shrink-0">
                  {t.charAt(0)}
                </div>
                <div>
                  <h5 className="font-extrabold text-xs text-slate-900 leading-tight">{t}</h5>
                  <span className="text-[10px] text-slate-400">PW Master Instructor</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features & Curriculum */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-black text-base text-slate-900 tracking-tight flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span>Key Curriculum & Deliverables</span>
          </h3>
          <p className="text-xs text-slate-500">What PW students receive in this batch package</p>
          <ul className="space-y-2 pt-1">
            {features.map((f, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="font-medium">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Section 6: Direct Objection Pitch Templates */}
      {templates && (
        <div className="p-6 rounded-3xl bg-slate-900 text-white space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquareQuote className="w-5 h-5 text-orange-400" />
              <h3 className="font-black text-base tracking-tight">
                Counselor Pitching Scripts when Parent Mentions {batch.batch_name}
              </h3>
            </div>
            <span className="text-[10px] font-black uppercase text-orange-300 bg-orange-950 px-3 py-1 rounded-full border border-orange-800">
              Objection Handlers
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {Object.entries(templates).map(([key, t]) => (
              <div
                key={key}
                className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700/80 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <h4 className="text-xs font-black text-orange-300">{t.title}</h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed whitespace-pre-line font-medium">
                    {t.script}
                  </p>
                </div>

                <button
                  onClick={() => copyScript(t.script)}
                  className="w-full py-2 rounded-xl bg-slate-700 hover:bg-orange-500 text-slate-200 hover:text-white font-extrabold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Script</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Comparison Modal */}
      {isCompareModalOpen && (
        <PWComparisonModal
          isOpen={isCompareModalOpen}
          onClose={() => setIsCompareModalOpen(false)}
          pwBatch={batch}
          verticalId={batch.vertical_id}
        />
      )}
    </div>
  );
}
