import React from 'react';
import { X, Check, Award, Layers, ArrowRight, ShieldCheck } from 'lucide-react';

export default function VerticalComparisonModal({ isOpen, onClose, candidates = [], winner = null, onSelectVertical }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-600 rounded-xl">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-black">Side-by-Side Multi-Vertical Comparison</h3>
              <p className="text-xs text-slate-400">Comparing top candidate options based on student academic fitment</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Winner Highlight Banner */}
        {winner && (
          <div className="bg-emerald-50 border-b border-emerald-100 p-4 px-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl">🏆</span>
              <div>
                <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Top Recommended Winner</div>
                <div className="text-sm font-bold text-emerald-950">{winner.name || winner.vertical_name} ({winner.fit_score || winner.overall_fit_score}%)</div>
              </div>
            </div>
            <div className="text-xs text-emerald-700 font-medium">
              Ranked #1 for highest curriculum overlap & student success probability
            </div>
          </div>
        )}

        {/* Comparison Table */}
        <div className="p-6 overflow-y-auto flex-1">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="p-3 font-bold text-slate-400 uppercase tracking-wider w-40">Metric / Attribute</th>
                  {candidates.map((cand, idx) => {
                    const isWinner = idx === 0;
                    return (
                      <th
                        key={cand.id}
                        className={`p-3 font-black text-sm ${
                          isWinner ? 'bg-indigo-50/80 text-indigo-900 border-t-2 border-indigo-600' : 'text-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          {isWinner && <span className="text-xs">🥇</span>}
                          <span>{cand.name}</span>
                        </div>
                        <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                          {cand.category?.toUpperCase()}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {/* Fit Score */}
                <tr className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-600">Overall Fitment Match</td>
                  {candidates.map((cand, idx) => (
                    <td key={cand.id} className={`p-3 ${idx === 0 ? 'bg-indigo-50/40 font-black' : ''}`}>
                      <span className={`px-2.5 py-1 rounded-full font-black text-xs ${
                        cand.fit_score >= 90 ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-100 text-indigo-800'
                      }`}>
                        {cand.fit_score}% Match
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Primary Target Exam */}
                <tr className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-600">Primary Exam Target</td>
                  {candidates.map((cand, idx) => (
                    <td key={cand.id} className={`p-3 font-semibold text-slate-800 ${idx === 0 ? 'bg-indigo-50/40' : ''}`}>
                      {cand.primary_exam || (Array.isArray(cand.primary_exams) ? cand.primary_exams[0] : 'Competitive')}
                    </td>
                  ))}
                </tr>

                {/* Course Duration */}
                <tr className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-600">Program Duration</td>
                  {candidates.map((cand, idx) => (
                    <td key={cand.id} className={`p-3 text-slate-700 ${idx === 0 ? 'bg-indigo-50/40' : ''}`}>
                      {cand.duration || `${cand.duration_months} Months`}
                    </td>
                  ))}
                </tr>

                {/* Course Fee & EMI */}
                <tr className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-600">Course Fee & 0% EMI</td>
                  {candidates.map((cand, idx) => {
                    const fee = cand.fee || cand.base_fee || 0;
                    return (
                      <td key={cand.id} className={`p-3 text-slate-700 ${idx === 0 ? 'bg-indigo-50/40' : ''}`}>
                        <div className="font-bold text-slate-900">₹{fee.toLocaleString('en-IN')}</div>
                        <div className="text-[10px] text-slate-500">₹{Math.round(fee / 6).toLocaleString('en-IN')}/mo (6 Mo EMI)</div>
                      </td>
                    );
                  })}
                </tr>

                {/* Verified Success Rate */}
                <tr className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-600">Verified Selection Rate</td>
                  {candidates.map((cand, idx) => (
                    <td key={cand.id} className={`p-3 text-emerald-700 font-bold ${idx === 0 ? 'bg-indigo-50/40' : ''}`}>
                      {cand.success_rate || `${cand.success_rate_percentage}%`}
                    </td>
                  ))}
                </tr>

                {/* Best For (Strength) */}
                <tr className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-600">Best Suited For</td>
                  {candidates.map((cand, idx) => (
                    <td key={cand.id} className={`p-3 text-slate-700 leading-relaxed ${idx === 0 ? 'bg-indigo-50/40' : ''}`}>
                      <div className="flex items-start gap-1">
                        <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span>{cand.best_for || (cand.match_reasons && cand.match_reasons[0]) || 'Curriculum mastery'}</span>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Trade-Off / Gap */}
                <tr className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-600">Trade-Off / Gap to Bridge</td>
                  {candidates.map((cand, idx) => (
                    <td key={cand.id} className={`p-3 text-slate-600 leading-relaxed ${idx === 0 ? 'bg-indigo-50/40' : ''}`}>
                      <div className="flex items-start gap-1 text-slate-600">
                        <span className="text-amber-500 font-bold">⚠</span>
                        <span>{cand.trade_off || (cand.gaps && cand.gaps[0]) || 'Requires consistent practice'}</span>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Action */}
                <tr>
                  <td className="p-3 font-bold text-slate-600">Action</td>
                  {candidates.map((cand, idx) => (
                    <td key={cand.id} className={`p-3 ${idx === 0 ? 'bg-indigo-50/40' : ''}`}>
                      <button
                        onClick={() => {
                          onSelectVertical(cand);
                          onClose();
                        }}
                        className={`w-full py-2 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1 cursor-pointer ${
                          idx === 0
                            ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        <span>Select for Pitch</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
