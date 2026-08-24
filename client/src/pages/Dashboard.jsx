import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Flame,
  Users,
  Trophy,
  PhoneCall,
  ArrowRight,
  TrendingUp,
  Radio,
  BookOpen,
  DollarSign,
  Award,
  Layers,
  Clock,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export function Dashboard({ onOpenAiRecommender }) {
  const { user } = useAuth();
  const [verticals, setVerticals] = useState([]);
  const [pwBatches, setPwBatches] = useState([]);
  const [toppers, setToppers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [vRes, bRes, tRes] = await Promise.all([
          api.getVerticals(),
          api.getPWBatches(),
          api.getToppers()
        ]);
        setVerticals(Array.isArray(vRes?.verticals) ? vRes.verticals : (Array.isArray(vRes) ? vRes : []));
        setPwBatches(Array.isArray(bRes?.batches) ? bRes.batches : (Array.isArray(bRes) ? bRes : []));
        setToppers(Array.isArray(tRes?.toppers) ? tRes.toppers : (Array.isArray(tRes) ? tRes : []));
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  const safeToppers = Array.isArray(toppers) ? toppers : [];
  const safeBatches = Array.isArray(pwBatches) ? pwBatches : [];

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-orange-950/70 to-slate-900 border border-orange-500/20 p-6 lg:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 text-xs font-black uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5" />
              <span>Physics Wallah Official Admissions Desk</span>
            </div>

            <h1 className="text-3xl lg:text-4xl font-black text-white tracking-tight">
              Namaste, {user?.name?.split(' ')[0] || 'Counselor'}! 🚀
            </h1>
            <p className="text-slate-300 text-xs lg:text-sm leading-relaxed font-medium">
              Pitching platform for 30+ Physics Wallah Online verticals. Select any live batch (*Arjuna, Lakshya, Prayas, Yakeen, Sankalp, Parakram*) to generate high-converting counselor pitch decks with instant audio teleprompter rehearsal.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/pitch-builder"
                className="px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs shadow-xl shadow-orange-500/30 transition-all flex items-center gap-2 transform active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Launch Pitch Builder Wizard</span>
              </Link>

              <button
                onClick={onOpenAiRecommender}
                className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs backdrop-blur-md border border-white/15 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Users className="w-4 h-4 text-orange-400" />
                <span>AI Student Matcher</span>
              </button>

              <Link
                to="/pw-batches"
                className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-all flex items-center gap-1.5"
              >
                <span>View All 22 Batches</span>
                <ArrowRight className="w-3.5 h-3.5 text-orange-400" />
              </Link>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
              <span className="text-[10px] font-black uppercase text-slate-400">Total PW Streams</span>
              <p className="text-2xl font-black text-white mt-1">30 Categories</p>
              <span className="text-[10px] text-emerald-400 font-bold">100% Live Online</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
              <span className="text-[10px] font-black uppercase text-slate-400">Active Batches</span>
              <p className="text-2xl font-black text-orange-400 mt-1">22+ Flagships</p>
              <span className="text-[10px] text-slate-400 font-bold">pw.live running</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
              <span className="text-[10px] font-black uppercase text-slate-400">Verified Toppers</span>
              <p className="text-2xl font-black text-amber-400 mt-1">AIR 1 & Top Ranks</p>
              <span className="text-[10px] text-slate-400 font-bold">Proof Deck Ready</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
              <span className="text-[10px] font-black uppercase text-slate-400">Average Course Fee</span>
              <p className="text-2xl font-black text-emerald-400 mt-1">₹4,999</p>
              <span className="text-[10px] text-slate-400 font-bold">Honest Pricing</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured PW Flagship Batches */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
              <Radio className="w-5 h-5 text-rose-500 animate-pulse" />
              <span>Physics Wallah Top Running Batches (pw.live)</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Live online programs with Kota master faculties, DPPs, and Saarthi doubt solving.
            </p>
          </div>
          <Link
            to="/pw-batches"
            className="text-xs font-bold text-orange-400 hover:text-orange-300 flex items-center gap-1"
          >
            <span>Explore All 22 Batches</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Batches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {safeBatches.slice(0, 6).map((batch) => {
            const teachers = Array.isArray(batch.teacher_names) ? batch.teacher_names : [];

            return (
              <div
                key={batch.batch_id}
                className="group rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-orange-500/60 shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="p-5 space-y-3.5">
                  {/* Top Tags */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 text-[10px] font-black uppercase">
                      pw.live Flagship
                    </span>
                    <span className="text-xs font-black text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/40">
                      {batch.success_rate || 92}% Selection
                    </span>
                  </div>

                  {/* Batch Title */}
                  <div>
                    <h3 className="font-black text-lg text-white group-hover:text-orange-400 transition-colors leading-tight">
                      {batch.batch_name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{batch.description}</p>
                  </div>

                  {/* Exam & Class Pills */}
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-300 font-bold border border-slate-700">
                      🎯 {batch.target_exam}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-300 font-semibold border border-slate-700">
                      🎓 {batch.target_class}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-300 font-semibold border border-slate-700">
                      ⏱️ {batch.duration}
                    </span>
                  </div>

                  {/* Teachers */}
                  {teachers.length > 0 && (
                    <div className="pt-1">
                      <span className="text-[10px] font-black uppercase text-slate-500 block mb-1">Top Faculty:</span>
                      <div className="flex flex-wrap gap-1">
                        {teachers.slice(0, 3).map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md bg-orange-950/40 border border-orange-800/40 text-[10px] font-extrabold text-orange-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer: Pricing & Action */}
                <div className="px-5 py-3.5 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Course Fee</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-base font-black text-white">
                        ₹{batch.discounted_fees?.toLocaleString('en-IN')}
                      </span>
                      {batch.original_fees > batch.discounted_fees && (
                        <span className="text-xs text-slate-500 line-through">
                          ₹{batch.original_fees?.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>

                  <Link
                    to={`/pitch-builder?verticalId=${batch.vertical_id || 'vert-iitjee'}&selectedBatch=${encodeURIComponent(batch.batch_name)}`}
                    className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-md shadow-orange-500/20 transition-all flex items-center gap-1"
                  >
                    <span>Pitch Batch</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* PW All India Toppers Proof Wall */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              <span>Physics Wallah Hall of Fame (AIR 1 & Top Rankers)</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Verified toppers to build instant trust and credibility during counselor calling.
            </p>
          </div>
          <Link to="/toppers" className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1">
            <span>View All Toppers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {safeToppers.slice(0, 3).map((topper) => (
            <div
              key={topper.id}
              className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-3 relative overflow-hidden group"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={topper.photo_url}
                  alt={topper.topper_name}
                  className="w-12 h-12 rounded-2xl object-cover border border-amber-500/40 shrink-0"
                />
                <div>
                  <h4 className="font-black text-sm text-white group-hover:text-amber-400 transition-colors">
                    {topper.topper_name}
                  </h4>
                  <span className="text-xs font-black text-amber-400 block">{topper.rank_achieved}</span>
                  <span className="text-[10px] text-slate-400 font-semibold">{topper.marks_or_percentile}</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 italic line-clamp-2">
                "{topper.testimonial_quote}"
              </p>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                <span className="text-slate-500 font-bold">{topper.city}</span>
                <span className="text-orange-400 font-extrabold">{topper.college_admitted}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
