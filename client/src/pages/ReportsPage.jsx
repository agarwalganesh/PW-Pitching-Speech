import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import {
  BarChart3,
  TrendingUp,
  Download,
  Calendar,
  Layers,
  Users,
  DollarSign,
  PieChart as PieIcon,
  Filter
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

export function ReportsPage() {
  const [counselorData, setCounselorData] = useState([]);
  const [verticalData, setVerticalData] = useState([]);
  const [deptData, setDeptData] = useState([]);
  const [funnelData, setFunnelData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReports() {
      try {
        const [cRes, vRes, dRes, fRes] = await Promise.all([
          api.getCounselorPerformance(),
          api.getVerticalConversion(),
          api.getDepartmentRevenue(),
          api.getLeadFunnel()
        ]);
        setCounselorData(cRes || []);
        setVerticalData(vRes || []);
        setDeptData(dRes || []);
        setFunnelData(fRes || []);
      } catch (err) {
        console.error('Failed to load reports', err);
      } finally {
        setLoading(false);
      }
    }
    loadReports();
  }, []);

  const COLORS = ['#2563EB', '#3B82F6', '#60A5FA', '#93C5FD', '#F97316', '#FB923C', '#10B981', '#6366F1'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Admissions Reports & Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Executive intelligence across counselor performance, vertical lead conversion, and department revenue.
          </p>
        </div>

        <button
          onClick={() => alert('Exporting complete Excel/CSV analytics data package...')}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md shadow-blue-500/20 flex items-center gap-1.5 self-start md:self-auto transition-transform transform active:scale-95"
        >
          <Download className="w-4 h-4" />
          <span>Export Analytics Report (Excel)</span>
        </button>
      </div>

      {/* Top Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top 6 Verticals by Estimated Revenue */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-extrabold text-slate-900 tracking-tight">
              Top Verticals by Enrollment Volume & Demand
            </h4>
            <span className="text-[10px] font-bold text-blue-600 uppercase bg-blue-50 px-2 py-0.5 rounded-md">
              Top 6 Streams
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={verticalData.slice(0, 6).map(v => ({
                  name: v.vertical_name.split('(')[0],
                  pitches: v.pitches_count,
                  enrollments: v.enrollments
                }))}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="pitches" name="Pitches Presented" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="enrollments" name="Confirmed Enrolled" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Funnel Pipeline Bar Chart */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-extrabold text-slate-900 tracking-tight">
              Admissions Lead Conversion Funnel
            </h4>
            <span className="text-[10px] font-bold text-emerald-600 uppercase bg-emerald-50 px-2 py-0.5 rounded-md">
              Funnel Stages
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ top: 10, right: 20, left: 30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                <XAxis type="number" tick={{ fontSize: 10 }} />
                <YAxis dataKey="stage" type="category" tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="count" name="Students in Stage" fill="#2563EB" radius={[0, 6, 6, 0]}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill || COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Department Revenue & Counselor Performance Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Revenue Table */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <h4 className="text-sm font-extrabold text-slate-900 tracking-tight">
            Department Revenue Contribution
          </h4>
          <div className="space-y-2">
            {deptData.map((d, index) => (
              <div key={d.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="font-extrabold text-xs text-slate-900">{d.name}</p>
                  <p className="text-[10px] text-slate-400">{d.counselor_count} Counselors • {d.enrollments} Enrollments</p>
                </div>
                <div className="text-right">
                  <p className="font-black text-xs text-blue-700">₹{(d.revenue / 100000).toFixed(1)} Lakhs</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Counselor Performance Detailed Table */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <h4 className="text-sm font-extrabold text-slate-900 tracking-tight">
            Counselor Conversion Performance Leaderboard
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-3">Counselor Name</th>
                  <th className="py-3 px-3">Department</th>
                  <th className="py-3 px-3">Students Handled</th>
                  <th className="py-3 px-3">Pitches Created</th>
                  <th className="py-3 px-3">Conversion Rate</th>
                  <th className="py-3 px-3 text-right">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {counselorData.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-3 font-extrabold text-slate-900">{c.name}</td>
                    <td className="py-3 px-3 text-slate-600">{c.department}</td>
                    <td className="py-3 px-3 font-semibold text-slate-800">{c.students_handled}+</td>
                    <td className="py-3 px-3 font-semibold text-blue-600">{c.pitches_created}</td>
                    <td className="py-3 px-3">
                      <span className="font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                        {c.conversion_rate}%
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right font-bold text-amber-700">
                      ★ {c.rating}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
