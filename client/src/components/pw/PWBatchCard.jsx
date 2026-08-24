import React from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Sparkles,
  Trophy,
  Users,
  ArrowRight,
  TrendingUp,
  Tag,
  CheckCircle2,
  Clock,
  Zap,
  Scale
} from 'lucide-react';

export function PWBatchCard({ batch, onOpenComparison }) {
  const teachers = Array.isArray(batch.teacher_names) ? batch.teacher_names : [];
  const features = Array.isArray(batch.features) ? batch.features : [];
  const toppers = Array.isArray(batch.last_year_toppers) ? batch.last_year_toppers : [];

  return (
    <div className="group rounded-3xl bg-white border border-slate-200/90 hover:border-orange-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden">
      <div className="p-6 space-y-4">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 text-[10px] font-black uppercase tracking-wider">
              PW Competitor Reference
            </span>
            <h3 className="font-black text-lg text-slate-900 group-hover:text-orange-600 transition-colors mt-1.5 leading-tight">
              {batch.batch_name}
            </h3>
          </div>
          <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200 shrink-0">
            {batch.success_rate || 88}% Success
          </span>
        </div>

        {/* Target Exam & Class */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="px-2.5 py-1 rounded-xl bg-blue-50 text-blue-700 font-bold border border-blue-100">
            🎯 {batch.target_exam}
          </span>
          <span className="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 font-semibold">
            🎓 {batch.target_class}
          </span>
          <span className="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 font-semibold">
            ⏱️ {batch.duration}
          </span>
        </div>

        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed font-medium">
          {batch.description}
        </p>

        {/* Teachers */}
        {teachers.length > 0 && (
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Faculty Panel:</span>
            <div className="flex flex-wrap gap-1">
              {teachers.slice(0, 3).map((t, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 text-[10px] font-bold"
                >
                  {t}
                </span>
              ))}
              {teachers.length > 3 && (
                <span className="text-[10px] text-slate-400 font-bold self-center">
                  +{teachers.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Features Highlights */}
        {features.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Features:</span>
            <ul className="space-y-1 text-[11px] text-slate-600">
              {features.slice(0, 2).map((f, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Card Footer: Pricing & Compare Actions */}
      <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase block">PW Market Pricing</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-black text-slate-900">
                ₹{batch.discounted_fees?.toLocaleString('en-IN')}
              </span>
              {batch.original_fees > batch.discounted_fees && (
                <span className="text-xs text-slate-400 line-through">
                  ₹{batch.original_fees?.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>

          <span className="text-[10px] font-extrabold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md">
            PWSAT: {batch.scholarship_range || '25-75%'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onOpenComparison && onOpenComparison(batch)}
            className="w-full py-2 px-3 rounded-xl bg-white hover:bg-orange-50 border border-slate-200 hover:border-orange-300 text-slate-700 hover:text-orange-700 font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-2xs"
          >
            <Scale className="w-3.5 h-3.5 text-orange-500" />
            <span>Compare with Us</span>
          </button>

          <Link
            to={`/pw-batches/${batch.batch_id}`}
            className="w-full py-2 px-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-md shadow-orange-500/20 transition-all flex items-center justify-center gap-1"
          >
            <span>Batch Intel</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
