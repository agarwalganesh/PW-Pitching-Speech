import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { CompetitorCompareTable } from '../components/market/CompetitorCompareTable';
import {
  BarChart3,
  TrendingUp,
  Shield,
  Layers,
  Sparkles,
  Award,
  DollarSign,
  Users,
  Target
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

export function MarketAnalysisPage() {
  const [verticals, setVerticals] = useState([]);
  const [selectedVerticalId, setSelectedVerticalId] = useState('');
  const [competitors, setCompetitors] = useState([]);
  const [marketAnalysis, setMarketAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const vRes = await api.getVerticals();
        setVerticals(vRes.verticals || []);
        if (vRes.verticals?.length > 0) {
          const first = vRes.verticals[0];
          setSelectedVerticalId(first.id);
          loadVerticalMarket(first.id);
        }
      } catch (err) {
        console.error('Failed to load market data', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const loadVerticalMarket = async (vId) => {
    try {
      const [compRes, mktRes] = await Promise.all([
        api.getCompetitors({ vertical_id: vId }),
        api.getMarketAnalysis({ vertical_id: vId })
      ]);
      setCompetitors(compRes || []);
      setMarketAnalysis(mktRes[0] || null);
    } catch (err) {
      console.error('Failed to fetch specific market data', err);
    }
  };

  const handleVerticalChange = (vId) => {
    setSelectedVerticalId(vId);
    loadVerticalMarket(vId);
  };

  const currentVertical = verticals.find(v => v.id === selectedVerticalId);

  // Chart data comparing PW vs Competitors
  const chartData = [
    {
      name: 'Physics Wallah',
      successRate: currentVertical?.success_rate_percentage || 91.8,
      avgFee: Math.round((currentVertical?.base_fee || 35000) / 1000),
      batchSize: currentVertical?.batch_size_avg || 45
    },
    {
      name: 'Competitor A (Legacy)',
      successRate: 85.0,
      avgFee: 155,
      batchSize: 140
    },
    {
      name: 'Competitor B (Chain)',
      successRate: 82.5,
      avgFee: 140,
      batchSize: 110
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Market Competition & SWOT Analysis
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time benchmarking across fees, batch sizes, success rates, and competitor vulnerability exploitation points.
          </p>
        </div>

        {/* Vertical Switcher */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-600">Select Vertical Stream:</label>
          <select
            value={selectedVerticalId}
            onChange={(e) => handleVerticalChange(e.target.value)}
            className="py-2 px-3.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white font-bold max-w-xs shadow-xs focus:ring-2 focus:ring-blue-100"
          >
            {verticals.map((v) => (
              <option key={v.id} value={v.id}>
                {v.vertical_name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Market Dynamic Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
          <p className="text-[11px] font-bold text-slate-400 uppercase">National Vacancies / Seats</p>
          <p className="text-base font-extrabold text-slate-900">
            {marketAnalysis?.total_vacancies || '18,000+ Tier-1 Seats'}
          </p>
          <p className="text-[10px] text-blue-600 font-semibold">Annual Intake Capacity</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Annual Test Applicants</p>
          <p className="text-base font-extrabold text-slate-900">
            {marketAnalysis?.applicants_count || '12.5 - 18.0 Lakhs'}
          </p>
          <p className="text-[10px] text-purple-600 font-semibold">High Conversion Funnel Demand</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Average Starting CTC</p>
          <p className="text-base font-extrabold text-emerald-600">
            {marketAnalysis?.avg_starting_salary || '₹14.0 - 24.0 LPA'}
          </p>
          <p className="text-[10px] text-emerald-700 font-semibold">Post Selection Earnings</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
          <p className="text-[11px] font-bold text-slate-400 uppercase">PW Competitive Advantage</p>
          <p className="text-base font-extrabold text-blue-700">
            {currentVertical?.success_rate_percentage || 91.8}%
          </p>
          <p className="text-[10px] text-emerald-600 font-semibold">Vs 82% Industry Benchmark</p>
        </div>
      </div>

      {/* Visual Comparison Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Success Rate Comparison Chart */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <h4 className="text-sm font-extrabold text-slate-900 tracking-tight">
            Success Rate Comparison (%)
          </h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="successRate" name="Selection Rate %" fill="#2563EB" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Fee vs Batch Size Comparison */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <h4 className="text-sm font-extrabold text-slate-900 tracking-tight">
            Fee (₹ in Thousands) vs Batch Size (Students)
          </h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="avgFee" name="Fee (₹ k)" fill="#F97316" radius={[6, 6, 0, 0]} />
                <Bar dataKey="batchSize" name="Batch Size" fill="#64748B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Side by Side Detailed Matrix & SWOT */}
      <CompetitorCompareTable
        vertical={currentVertical}
        competitors={competitors}
        marketAnalysis={marketAnalysis}
      />
    </div>
  );
}
