import React from 'react';
import { Award, CheckCircle2, AlertTriangle, Layers, BookCheck, ShieldCheck, HelpCircle, ExternalLink } from 'lucide-react';

export default function FitmentScorecard({ recommendation, onCompareClick, onGeneratePitchClick }) {
  if (!recommendation) return null;

  const { vertical, overall_fit_score, score_breakdown = {}, match_reasons = [], preparation_gaps = [], exam_coverage = [] } = recommendation;

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score >= 75) return 'text-indigo-600 bg-indigo-50 border-indigo-200';
    return 'text-amber-600 bg-amber-50 border-amber-200';
  };

  const getProgressColor = (score) => {
    if (score >= 90) return 'bg-emerald-500';
    if (score >= 75) return 'bg-indigo-500';
    return 'bg-amber-500';
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-black text-white shadow-lg">
            🥇
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-yellow-400 bg-yellow-400/10 px-2.5 py-0.5 rounded-full border border-yellow-400/20">
                #1 Best Fit Recommendation
              </span>
              <span className="text-xs font-medium text-slate-400">
                {vertical?.category_type?.toUpperCase()}
              </span>
            </div>
            <h2 className="text-2xl font-black text-white mt-1">
              {vertical?.vertical_name}
            </h2>
            <p className="text-slate-300 text-xs mt-0.5">
              Target Audience: {vertical?.target_audience} • Duration: {vertical?.duration_months} Months • Fee: ₹{vertical?.base_fee?.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        {/* Fit Score Badge */}
        <div className="flex items-center gap-4">
          <div className="text-center px-5 py-3 rounded-2xl bg-white/10 backdrop-blur border border-white/15">
            <div className="text-3xl font-black text-emerald-400">
              {overall_fit_score}%
            </div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
              Overall Fit Match
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={onGeneratePitchClick}
              className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Award className="w-4 h-4" />
              Generate Counsellor Pitch
            </button>
            <button
              onClick={onCompareClick}
              className="px-5 py-2 bg-white/15 hover:bg-white/25 text-white font-semibold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Layers className="w-4 h-4" />
              Compare Top 4 Options
            </button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* 7-Factor Score Breakdown */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <BookCheck className="w-4 h-4 text-indigo-600" />
            7-Dimension Deterministic Fitment Breakdown
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {[
              { label: 'Exam Relevance', score: score_breakdown.exam_match, weight: '25%' },
              { label: 'Syllabus Overlap', score: score_breakdown.syllabus_match, weight: '20%' },
              { label: 'Academic Stream', score: score_breakdown.academic_match, weight: '20%' },
              { label: 'Prep Level Match', score: score_breakdown.preparation_match, weight: '15%' },
              { label: 'Timeline Match', score: score_breakdown.timeline_match, weight: '10%' },
              { label: 'Board Synergy', score: score_breakdown.board_match, weight: '5%' },
              { label: 'Career Goal Fit', score: score_breakdown.goal_match, weight: '5%' }
            ].map((factor, i) => (
              <div key={i} className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[11px] font-bold text-slate-700">{factor.label}</span>
                  <span className="text-[10px] text-slate-400">({factor.weight})</span>
                </div>
                <div className="text-lg font-black text-slate-800 mb-1.5">
                  {factor.score || 0}%
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${getProgressColor(factor.score || 0)}`}
                    style={{ width: `${factor.score || 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reasons & Gaps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Why It Fits */}
          <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Why This Vertical is Best for This Student
            </h4>
            <ul className="space-y-2.5">
              {match_reasons.map((r, idx) => (
                <li key={idx} className="text-xs text-emerald-950 flex items-start gap-2 font-medium">
                  <span className="text-emerald-600 font-black mt-0.5">•</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Gaps & Bridging Plan */}
          <div className="bg-amber-50/60 border border-amber-200/80 rounded-xl p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-3 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              Identified Academic Gaps & Resolution Strategy
            </h4>
            <ul className="space-y-2.5">
              {preparation_gaps.map((g, idx) => (
                <li key={idx} className="text-xs text-amber-950 flex items-start gap-2 font-medium">
                  <span className="text-amber-600 font-black mt-0.5">⚠</span>
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Exam Coverage Mapping (Section 7) */}
        {exam_coverage.length > 0 && (
          <div className="pt-2 border-t border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              Supported Exam Coverage & Syllabus Overlap Mapping
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {exam_coverage.map((cov, i) => (
                <div key={i} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{cov.examName}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getScoreColor(cov.overlapPercentage)}`}>
                      {cov.overlapPercentage}% Overlap
                    </span>
                  </div>
                  <div className="text-[10px] font-semibold text-indigo-700">{cov.coverageType}</div>
                  <p className="text-[11px] text-slate-600 leading-snug">{cov.whySupported}</p>
                  <p className="text-[10px] text-slate-400 italic">Bridging: {cov.gapOrExtraRequired}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
