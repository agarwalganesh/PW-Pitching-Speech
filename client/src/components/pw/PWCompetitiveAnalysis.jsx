import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import {
  BarChart3,
  TrendingUp,
  PieChart as PieIcon,
  Users,
  Shield,
  Layers,
  Sparkles,
  Award
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export function PWCompetitiveAnalysis() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.getPWAnalytics();
        setAnalytics(res);
      } catch (err) {
        console.error('Failed to load PW analytics', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const COLORS = ['#F97316', '#2563EB', '#10B981', '#6366F1'];

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-400 font-bold mt-2">Loading competitive market analytics...</p>
      </div>
    );
  }

  const marketData = [
    { name: 'Physics Wallah (Mass Online)', students: analytics?.market_share?.pw_enrolled_estimate || 84000, fill: '#F97316' },
    { name: 'Other Offline Centers', students: analytics?.market_share?.other_offline_coaching || 36500, fill: '#64748B' },
    { name: 'Our Institute (Personal Cohorts)', students: analytics?.market_share?.our_institute_enrolled || 24500, fill: '#2563EB' }
  ];

  return (
    <div className="space-y-6">
      {/* Top 3 Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Our Market Penetration</span>
          <h3 className="text-2xl font-black text-blue-700">
            {analytics?.market_share?.our_market_penetration_percent}%
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            24,500 students enrolled across regional cohorts.
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Average Course Fee</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">₹{analytics?.average_fee_comparison?.our_average_fee?.toLocaleString('en-IN')}</span>
            <span className="text-xs text-slate-400">(PW: ₹{analytics?.average_fee_comparison?.pw_average_fee?.toLocaleString('en-IN')})</span>
          </div>
          <p className="text-xs text-emerald-600 font-semibold">
            80% lower than legacy Allen/Aakash (₹1.45 Lakhs).
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Primary Switching Driver</span>
          <h3 className="text-2xl font-black text-orange-600">46%</h3>
          <p className="text-xs text-slate-500 font-medium">
            Students switch from PW due to lack of personal doubt solving in 500+ student classes.
          </p>
        </div>
      </div>

      {/* Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Regional Market Share Distribution */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-black text-slate-900 tracking-tight">
              Regional Student Distribution (1.45 Lakh Total)
            </h4>
            <span className="text-[10px] font-black text-orange-600 uppercase bg-orange-50 px-2 py-0.5 rounded-md">
              Market Share
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={marketData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="students" name="Students Enrolled" radius={[6, 6, 0, 0]}>
                  {marketData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Why Students Switch from PW to Us */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-black text-slate-900 tracking-tight">
              Why Students Choose Our Institute Over PW
            </h4>
            <span className="text-[10px] font-black text-blue-600 uppercase bg-blue-50 px-2 py-0.5 rounded-md">
              Switching Drivers
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analytics?.switching_factors || []}
                  dataKey="percentage"
                  nameKey="reason"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={45}
                  paddingAngle={4}
                >
                  {(analytics?.switching_factors || []).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-slate-600 pt-1">
            {(analytics?.switching_factors || []).map((s, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="truncate">{s.reason}: <strong>{s.percentage}%</strong></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
