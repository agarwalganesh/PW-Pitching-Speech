import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { api } from '../../services/api';
import { Sparkles, ArrowRight, CheckCircle2, DollarSign, Target, GraduationCap, Compass } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function AIStudentMatchModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [stream, setStream] = useState('PCM / Engineering');
  const [educationLevel, setEducationLevel] = useState('Class 11 / 12');
  const [targetGoal, setTargetGoal] = useState('Top Tier College Admission');
  const [budget, setBudget] = useState('60000');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleRecommend = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await api.recommendVerticals({
        stream,
        educationLevel,
        targetGoal,
        budget: Number(budget)
      });
      setResults(data);
    } catch (err) {
      console.error('Recommendation failed', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectVertical = (vertical) => {
    onClose();
    navigate(`/pitch-builder?verticalId=${vertical.id}`);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="AI Student Vertical Matcher" maxWidth="max-w-3xl">
      <div className="space-y-6">
        <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 text-blue-900 text-xs">
          <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
            <Sparkles className="w-4 h-4" />
          </div>
          <p>
            Enter the prospective student's academic background and career goals. Our matching algorithm cross-references candidate criteria against all <strong>30 Exam Verticals</strong> to recommend the highest conversion batch.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleRecommend} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
              Current Stream / Background
            </label>
            <select
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-xs font-medium text-slate-800 bg-white"
            >
              <option value="PCM / Engineering">Science (PCM / Math / Physics)</option>
              <option value="PCB / Medical">Science (PCB / Bio / Medical)</option>
              <option value="Commerce / Finance">Commerce / Accounts / Economics</option>
              <option value="Arts / Humanities / Law">Arts / Humanities / Social Sciences</option>
              <option value="B.Tech / BE Graduate">B.Tech / Engineering Graduate</option>
              <option value="B.Sc / Science Graduate">B.Sc / Pure Sciences Graduate</option>
              <option value="Middle School (Class 6-8)">Middle School (Junior Classes)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-blue-600" />
              Current Class / Stage
            </label>
            <select
              value={educationLevel}
              onChange={(e) => setEducationLevel(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-xs font-medium text-slate-800 bg-white"
            >
              <option value="Class 6th - 8th">Class 6th, 7th or 8th (Middle School)</option>
              <option value="Class 9th - 10th">Class 9th or 10th (Secondary)</option>
              <option value="Class 11 / 12">Class 11th or 12th (Senior Secondary)</option>
              <option value="12th Passed / Dropper">12th Passed / Repeater / Dropper</option>
              <option value="College Graduate / Final Year">College Graduate / Final Year</option>
              <option value="Working Professional">Working Professional</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-blue-600" />
              Target Career Outcome
            </label>
            <select
              value={targetGoal}
              onChange={(e) => setTargetGoal(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-xs font-medium text-slate-800 bg-white"
            >
              <option value="Top Tier College Admission">Premier College Admission (IIT / AIIMS / IIM / NLU)</option>
              <option value="Central & State Govt Officer">Government Executive Officer (IAS / IPS / SSC / PSC / Banking)</option>
              <option value="Engineering & Technical PSU">Technical PSU Engineer (IOCL / ONGC / CPWD / RRB)</option>
              <option value="Corporate Professional & Big 4">Corporate High Finance & Global Accountancy (CA / CS / ACCA)</option>
              <option value="Study Abroad & International Career">Study Abroad / Overseas Work (IELTS / Master's)</option>
              <option value="Scientific Research & Professorship">Junior Research Fellowship (JRF / CSIR / UGC Professor)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5 flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-blue-600" />
              Annual Coaching Budget (₹)
            </label>
            <input
              type="number"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-xs font-medium text-slate-800"
              placeholder="e.g. 50000"
            />
          </div>

          <div className="md:col-span-2 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Analyze & Find Best Matching Verticals</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Results List */}
        {results && (
          <div className="space-y-3 pt-4 border-t border-slate-100 animate-in fade-in duration-300">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Recommended Vertical Matches ({results.length})
            </h4>

            <div className="space-y-2.5">
              {results.map((res, index) => {
                const v = res.vertical;
                return (
                  <div
                    key={v.id}
                    className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center">
                          #{index + 1}
                        </span>
                        <h5 className="font-extrabold text-sm text-slate-900">{v.vertical_name}</h5>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px]">
                          {res.matchScore}% Match
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">{res.matchReason}</p>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600 pt-1">
                        <span className="font-bold text-slate-700">Course Fee: ₹{v.base_fee?.toLocaleString('en-IN')}</span>
                        <span>•</span>
                        <span>Success Rate: <strong className="text-blue-600">{v.success_rate_percentage}%</strong></span>
                        <span>•</span>
                        <span>Duration: {v.duration_months} Months</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelectVertical(v)}
                      className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/20 flex items-center gap-1.5 shrink-0 transition-transform transform active:scale-95"
                    >
                      <span>Create Pitch</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
