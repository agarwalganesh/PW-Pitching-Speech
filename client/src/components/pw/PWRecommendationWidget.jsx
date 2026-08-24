import React, { useState } from 'react';
import { api } from '../../services/api';
import {
  Sparkles,
  Target,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Zap,
  DollarSign,
  GraduationCap
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function PWRecommendationWidget({ onBatchSelected }) {
  const [targetClass, setTargetClass] = useState('11th');
  const [stream, setStream] = useState('PCM');
  const [exam, setExam] = useState('JEE');
  const [dropper, setDropper] = useState('no');
  const [budget, setBudget] = useState('6000');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleRecommend = async (e) => {
    e?.preventDefault();
    setLoading(true);
    try {
      const res = await api.recommendPWBatch({
        targetClass,
        stream,
        exam,
        dropper: dropper === 'yes',
        budget: parseFloat(budget)
      });
      setResult(res);
    } catch (err) {
      console.error('PW recommendation error', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-orange-100 text-orange-600">
              <Target className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              PW Batch Selection Decision Guide (Section 5)
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Counselor tool to identify the exact PW competitor batch matching a student profile.
          </p>
        </div>
      </div>

      {/* Inputs Form */}
      <form onSubmit={handleRecommend} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div>
          <label className="block text-[11px] font-black uppercase text-slate-700 mb-1">Class / Stage</label>
          <select
            value={targetClass}
            onChange={(e) => setTargetClass(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-slate-50 focus:bg-white"
          >
            <option value="8th-10th">Class 8th - 10th</option>
            <option value="11th">Class 11th</option>
            <option value="12th">Class 12th</option>
            <option value="12th_pass">12th Pass / Dropper</option>
            <option value="Graduate">Graduate / College</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-black uppercase text-slate-700 mb-1">Academic Stream</label>
          <select
            value={stream}
            onChange={(e) => setStream(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-slate-50 focus:bg-white"
          >
            <option value="PCM">PCM (Engineering)</option>
            <option value="PCB">PCB (Medical)</option>
            <option value="Commerce">Commerce / CA</option>
            <option value="Engineering">B.Tech (GATE)</option>
            <option value="General">General / Arts</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-black uppercase text-slate-700 mb-1">Target Examination</label>
          <select
            value={exam}
            onChange={(e) => setExam(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-slate-50 focus:bg-white"
          >
            <option value="JEE">IIT-JEE Main+Adv</option>
            <option value="NEET">NEET UG Medical</option>
            <option value="GATE">GATE & PSU</option>
            <option value="UPSC">UPSC Civil Services</option>
            <option value="BANKING">Banking (SBI/IBPS)</option>
            <option value="SSC">SSC CGL / CHSL</option>
            <option value="CA">CA Foundation/Inter</option>
            <option value="CUET">CUET UG / PG</option>
            <option value="DEFENCE">NDA / CDS</option>
            <option value="TEACHING">CTET / Super TET</option>
            <option value="OLYMPIAD">NTSE & Olympiads</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-black uppercase text-slate-700 mb-1">Dropper / Repeater?</label>
          <select
            value={dropper}
            onChange={(e) => setDropper(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-slate-50 focus:bg-white"
          >
            <option value="no">No (Regular Student)</option>
            <option value="yes">Yes (Dropper / 12th Pass)</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-md shadow-orange-500/20 flex items-center justify-center gap-1.5 transition-transform transform active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{loading ? 'Evaluating...' : 'Find PW Batch'}</span>
          </button>
        </div>
      </form>

      {/* Recommendation Results Card */}
      {result && (
        <div className="p-5 rounded-2xl bg-orange-50/60 border border-orange-200 space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider text-orange-900 bg-orange-200/80 px-2.5 py-0.5 rounded-full">
              Recommended Competitor Batch Match ({result.primary_recommendation?.match_score}% Score)
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-orange-200 shadow-2xs">
            <div className="space-y-1">
              <h4 className="text-base font-black text-slate-900">
                {result.primary_recommendation?.batch?.batch_name}
              </h4>
              <p className="text-xs text-orange-800 font-semibold">{result.primary_recommendation?.reason}</p>
              <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                <span>⏱️ {result.primary_recommendation?.batch?.duration}</span>
                <span>•</span>
                <span>🎯 {result.primary_recommendation?.batch?.target_exam}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">PW Market Fee</span>
                <span className="text-base font-black text-orange-600">
                  ₹{result.primary_recommendation?.batch?.discounted_fees?.toLocaleString('en-IN')}
                </span>
              </div>

              <Link
                to={`/pw-batches/${result.primary_recommendation?.batch?.batch_id}`}
                className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-md shadow-orange-500/20"
              >
                Inspect Batch
              </Link>
            </div>
          </div>

          {/* Alternative matches */}
          {result.alternative_matches?.length > 0 && (
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Alternative PW Batches:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {result.alternative_matches.map((alt, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 text-xs flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-900">{alt.batch.batch_name}</span>
                      <p className="text-[10px] text-slate-400">{alt.reason}</p>
                    </div>
                    <span className="font-black text-slate-700 text-xs">₹{alt.batch.discounted_fees}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
