import React, { useState } from 'react';
import { Check, X, Shield, Sparkles, TrendingUp, AlertTriangle, Lightbulb } from 'lucide-react';

export function CompetitorCompareTable({ vertical, competitors = [], marketAnalysis }) {
  const [activeTab, setActiveTab] = useState('comparison'); // 'comparison' | 'swot'

  // Default mock comparison if none in DB
  const defaultCompetitors = [
    {
      id: 'c-allen',
      name: 'Allen Career Institute / Legacy Offline',
      fees: '₹1,50,000 - ₹1,80,000 / yr',
      batch_size: '120 - 180 Students / Hall',
      faculty_reputation: 'Kota Stars (Tier-1 batch only)',
      success_rate: 86.0,
      weak_points: ['Overcrowded batch sizes', 'Inflexible batch reshuffling', 'Exorbitant non-refundable fees'],
      strengths: ['Long brand history', 'Kota presence']
    },
    {
      id: 'c-aakash',
      name: 'Aakash BYJU\'S / Generic Chain',
      fees: '₹1,35,000 - ₹1,65,000 / yr',
      batch_size: '100+ Students',
      faculty_reputation: 'Variable in Non-Metros',
      success_rate: 84.5,
      weak_points: ['Heavy dependency on recorded videos', 'Delayed doubt resolution', 'High faculty churn'],
      strengths: ['Pan-India network', 'Good test series']
    }
  ];

  const comps = competitors.length > 0 ? competitors : defaultCompetitors;
  const swot = marketAnalysis || {
    swot_strengths: ['Kota Top HOD faculty direct teaching', '40-60% more affordable fee structure', 'AI-powered adaptive test engine'],
    swot_weaknesses: ['Expanding offline physical study centers in South India'],
    swot_opportunities: ['Rapid surge in Tier-2/3 exam aspirants', 'Integration of bilingual digital modules'],
    swot_threats: ['Local unorganized coaching discount tactics']
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Tabs Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/60">
        <div>
          <h4 className="font-extrabold text-base text-slate-900 tracking-tight">
            Market Benchmark & Pitching Edge
          </h4>
          <p className="text-xs text-slate-500">Why parents and students choose our institute over competitors</p>
        </div>

        <div className="flex items-center p-1 rounded-xl bg-slate-200/70 text-xs font-bold">
          <button
            onClick={() => setActiveTab('comparison')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'comparison' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Side-by-Side Matrix
          </button>
          <button
            onClick={() => setActiveTab('swot')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'swot' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            SWOT Analysis
          </button>
        </div>
      </div>

      {activeTab === 'comparison' ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-100/70 text-slate-700 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-6">Comparison Factor</th>
                <th className="py-3.5 px-6 bg-blue-50/70 text-blue-900 border-x border-blue-100">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    <span>Physics Wallah (PW)</span>
                  </div>
                </th>
                {comps.map((comp) => (
                  <th key={comp.id} className="py-3.5 px-6 text-slate-600">
                    {comp.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {/* Fee Row */}
              <tr>
                <td className="py-4 px-6 font-bold text-slate-900">Total Course Fee</td>
                <td className="py-4 px-6 bg-blue-50/40 border-x border-blue-100 font-extrabold text-blue-700">
                  ₹{vertical?.base_fee ? vertical.base_fee.toLocaleString('en-IN') : '34,999'}
                  <span className="block text-[10px] font-normal text-emerald-600">Up to 60% Savings</span>
                </td>
                {comps.map((comp) => (
                  <td key={comp.id} className="py-4 px-6 text-slate-600">
                    {comp.fees}
                  </td>
                ))}
              </tr>

              {/* Batch Size Row */}
              <tr>
                <td className="py-4 px-6 font-bold text-slate-900">Average Batch Size</td>
                <td className="py-4 px-6 bg-blue-50/40 border-x border-blue-100 font-bold text-slate-900">
                  {vertical?.batch_size_avg || 45} Students
                  <span className="block text-[10px] font-semibold text-blue-600">High Teacher Attention</span>
                </td>
                {comps.map((comp) => (
                  <td key={comp.id} className="py-4 px-6 text-rose-700 font-medium">
                    {comp.batch_size}
                  </td>
                ))}
              </tr>

              {/* Success Rate */}
              <tr>
                <td className="py-4 px-6 font-bold text-slate-900">Verified Selection Rate</td>
                <td className="py-4 px-6 bg-blue-50/40 border-x border-blue-100 font-extrabold text-emerald-600 text-sm">
                  {vertical?.success_rate_percentage || 91.8}%
                </td>
                {comps.map((comp) => (
                  <td key={comp.id} className="py-4 px-6 text-slate-600 font-medium">
                    {comp.success_rate}%
                  </td>
                ))}
              </tr>

              {/* Doubt Clearing */}
              <tr>
                <td className="py-4 px-6 font-bold text-slate-900">Doubt Clearing Support</td>
                <td className="py-4 px-6 bg-blue-50/40 border-x border-blue-100 font-semibold text-slate-900">
                  <span className="inline-flex items-center gap-1 text-emerald-600 font-bold">
                    <Check className="w-4 h-4" /> 24/7 AI + Daily 2-Hour Live Clinics
                  </span>
                </td>
                {comps.map((comp) => (
                  <td key={comp.id} className="py-4 px-6 text-slate-500">
                    <span className="inline-flex items-center gap-1 text-rose-600 font-medium">
                      <X className="w-4 h-4" /> Limited Counter Hours
                    </span>
                  </td>
                ))}
              </tr>

              {/* Competitor Weak Points (Counselor Exploitation Edge) */}
              <tr>
                <td className="py-4 px-6 font-bold text-slate-900">Competitor Weak Points</td>
                <td className="py-4 px-6 bg-blue-50/40 border-x border-blue-100 text-[11px] font-semibold text-blue-800">
                  Complete Transparent Refund & Merit Scholarship Guarantee
                </td>
                {comps.map((comp) => {
                  const weakPoints = Array.isArray(comp.weak_points) ? comp.weak_points : [];
                  return (
                    <td key={comp.id} className="py-4 px-6 text-[11px] text-rose-600">
                      <ul className="list-disc list-inside space-y-1">
                        {weakPoints.map((wp, idx) => (
                          <li key={idx}>{wp}</li>
                        ))}
                      </ul>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        /* SWOT Grid View */
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Strengths */}
          <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
            <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wider">
              <Shield className="w-4 h-4 text-emerald-600" />
              <span>Core Strengths (USPs)</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {(swot.swot_strengths || []).map((s, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200/80 space-y-2">
            <div className="flex items-center gap-2 text-rose-800 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Market Weaknesses Addressed</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {(swot.swot_weaknesses || []).map((w, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Opportunities */}
          <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80 space-y-2">
            <div className="flex items-center gap-2 text-blue-800 font-bold text-xs uppercase tracking-wider">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>Growth Opportunities</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {(swot.swot_opportunities || []).map((o, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Threats */}
          <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider">
              <Lightbulb className="w-4 h-4 text-amber-600" />
              <span>Market Threats Counter-Strategy</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {(swot.swot_threats || []).map((t, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
