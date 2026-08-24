import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import {
  Layers,
  Sparkles,
  Trophy,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  Award,
  ChevronLeft,
  Calendar,
  Building,
  ArrowRight,
  Briefcase,
  Radio,
  Clock,
  ExternalLink
} from 'lucide-react';
import { CategoryBadge } from '../components/common/Badge';
import { TopperCard } from '../components/toppers/TopperCard';
import { CompetitorCompareTable } from '../components/market/CompetitorCompareTable';

export function VerticalDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [vertical, setVertical] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDetail() {
      try {
        const data = await api.getVerticalById(id);
        setVertical(data);
      } catch (err) {
        console.error('Failed to load vertical details', err);
      } finally {
        setLoading(false);
      }
    }
    loadDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-400 font-bold mt-2">Loading official Physics Wallah vertical details...</p>
      </div>
    );
  }

  if (!vertical) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 p-8">
        <h3 className="text-base font-bold text-slate-800">Vertical Not Found</h3>
        <Link to="/verticals" className="text-xs font-bold text-blue-600 hover:underline mt-2 inline-block">
          Return to Verticals Directory
        </Link>
      </div>
    );
  }

  const primaryExams = Array.isArray(vertical.primary_exams) ? vertical.primary_exams : [];
  const secondaryExams = Array.isArray(vertical.secondary_exams) ? vertical.secondary_exams : [];
  const careerOutcomes = Array.isArray(vertical.career_outcomes) ? vertical.career_outcomes : [];
  const usps = Array.isArray(vertical.usps) ? vertical.usps : [];
  const liveBatches = Array.isArray(vertical.live_batches)
    ? vertical.live_batches
    : typeof vertical.live_batches === 'string'
    ? JSON.parse(vertical.live_batches)
    : [];
  const toppers = vertical.toppers || [];

  return (
    <div className="space-y-6">
      {/* Back breadcrumb */}
      <button
        onClick={() => navigate('/verticals')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back to All 30 Verticals</span>
      </button>

      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 lg:p-8 shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <CategoryBadge category={vertical.category_type} />
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-extrabold border border-emerald-400/20">
                {vertical.success_rate_percentage}% Verified Selection Rate
              </span>
              <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-bold border border-orange-400/20">
                Official pw.live Stream
              </span>
            </div>

            <h1 className="text-2xl lg:text-4xl font-black tracking-tight">{vertical.vertical_name}</h1>
            <p className="text-slate-300 text-xs lg:text-sm leading-relaxed">{vertical.target_audience}</p>

            <div className="flex flex-wrap items-center gap-4 text-xs pt-2">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Standard Fee</span>
                <span className="text-base font-extrabold text-white">₹{vertical.base_fee?.toLocaleString('en-IN')}</span>
              </div>
              <div className="border-l border-slate-700 pl-4">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Duration</span>
                <span className="text-base font-extrabold text-white">{vertical.duration_months} Months</span>
              </div>
              <div className="border-l border-slate-700 pl-4">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">0% EMI Available</span>
                <span className="text-base font-extrabold text-emerald-400">
                  ₹{Math.round((vertical.base_fee || 35000) / (vertical.emi_months || 3)).toLocaleString('en-IN')}/mo
                </span>
              </div>
            </div>
          </div>

          {/* Launch Pitch CTA */}
          <div className="shrink-0 space-y-2">
            <Link
              to={`/pitch-builder?verticalId=${vertical.id}`}
              className="w-full px-6 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-sm shadow-xl shadow-orange-500/30 flex items-center justify-center gap-2 transition-transform transform active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch Pitch Builder</span>
            </Link>
            <p className="text-[10px] text-center text-slate-400">Loads pw.live batches & topper proof</p>
          </div>
        </div>

        {/* Decorative background gradients */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 rounded-full bg-blue-500/20 blur-3xl" />
      </div>

      {/* OFFICIAL PW.LIVE BATCHES SECTION */}
      {liveBatches.length > 0 && (
        <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
              <h3 className="font-extrabold text-base text-slate-900 tracking-tight flex items-center gap-2">
                <Radio className="w-4 h-4 text-rose-600" />
                <span>Live pw.live Running Batches ({liveBatches.length})</span>
              </h3>
            </div>
            <span className="text-[11px] font-black text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
              Physics Wallah Official Schedule
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {liveBatches.map((batch, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200 hover:border-blue-300 transition-all flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                      Active
                    </span>
                    <span className="text-xs font-black text-blue-700">{batch.fee}</span>
                  </div>
                  <h4 className="font-extrabold text-xs text-slate-900 leading-tight">{batch.name}</h4>
                </div>

                <div className="pt-2 border-t border-slate-200/60 text-[11px] text-slate-500 space-y-1">
                  <p className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{batch.timing}</span>
                  </p>
                  <p className="text-[10px] text-slate-400">Validity: {batch.validity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Primary Exams Covered & USPs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Exams */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-extrabold text-base text-slate-900 tracking-tight flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-600" />
            <span>Target Examinations Covered</span>
          </h3>
          <div className="space-y-2">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase mb-1">Primary Exams:</p>
              <div className="flex flex-wrap gap-1.5">
                {primaryExams.map((exam, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-100 text-xs font-bold text-blue-800"
                  >
                    {exam}
                  </span>
                ))}
              </div>
            </div>
            {secondaryExams.length > 0 && (
              <div className="pt-2">
                <p className="text-[11px] font-bold text-slate-400 uppercase mb-1">Secondary / Lateral Options:</p>
                <div className="flex flex-wrap gap-1.5">
                  {secondaryExams.map((exam, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-lg bg-slate-100 text-xs font-semibold text-slate-700"
                    >
                      {exam}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Core USPs */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-extrabold text-base text-slate-900 tracking-tight flex items-center gap-2">
            <Award className="w-4 h-4 text-orange-500" />
            <span>Physics Wallah Ecosystem USPs</span>
          </h3>
          <ul className="space-y-2">
            {usps.map((usp, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="font-medium">{usp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Career Outcomes & Packages */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 tracking-tight flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-600" />
              <span>Career Outcomes & Starting Compensation</span>
            </h3>
            <p className="text-xs text-slate-500">Key career pathways and starting CTC packages upon exam clearance</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {careerOutcomes.map((career, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
              <h5 className="font-bold text-xs text-slate-900">{career.role}</h5>
              <p className="text-sm font-extrabold text-emerald-700">{career.package}</p>
              {career.perks && <p className="text-[11px] text-slate-500">{career.perks}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* Previous Year Topper Showcase */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span>Physics Wallah Top Rankers Proof ({toppers.length})</span>
            </h3>
            <p className="text-xs text-slate-500">Real AIR rankers from this vertical for parent verification</p>
          </div>
          <Link
            to={`/toppers?vertical_id=${vertical.id}`}
            className="text-xs font-bold text-blue-600 hover:underline"
          >
            View All Rankers
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {toppers.slice(0, 3).map((topper) => (
            <TopperCard key={topper.id} topper={topper} />
          ))}
        </div>
      </div>

      {/* Market Benchmark Matrix & SWOT */}
      <CompetitorCompareTable
        vertical={vertical}
        competitors={vertical.competitors || []}
        marketAnalysis={vertical.market_analysis}
      />
    </div>
  );
}
