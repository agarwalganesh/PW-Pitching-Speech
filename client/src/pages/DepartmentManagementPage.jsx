import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import {
  Building2,
  Users,
  Layers,
  Sparkles,
  ArrowRight,
  Shield,
  Cpu,
  Activity,
  TrendingUp,
  BookOpen,
  Award,
  Globe,
  GraduationCap
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function DepartmentManagementPage() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDepts() {
      try {
        const data = await api.getDepartments();
        setDepartments(data || []);
      } catch (err) {
        console.error('Failed to load departments', err);
      } finally {
        setLoading(false);
      }
    }
    loadDepts();
  }, []);

  const getDeptIcon = (name) => {
    if (name.includes('Engineering')) return Cpu;
    if (name.includes('Medical')) return Activity;
    if (name.includes('Commerce')) return TrendingUp;
    if (name.includes('Government')) return Shield;
    if (name.includes('Research')) return BookOpen;
    if (name.includes('Professional')) return Award;
    if (name.includes('Language')) return Globe;
    return GraduationCap;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            The 8 Academic Departments
          </h1>
          <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-extrabold text-xs">
            8 Departments Matrix
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Complete structural mapping of all 30 exam verticals grouped across the 8 administrative divisions.
        </p>
      </div>

      {/* 8 Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {departments.map((dept, index) => {
          const Icon = getDeptIcon(dept.name);
          const verticals = dept.verticals || [];

          return (
            <div
              key={dept.id}
              className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase text-blue-600 tracking-wider">
                      Department #{index + 1}
                    </span>
                    <h3 className="font-extrabold text-lg text-slate-900 leading-tight">{dept.name}</h3>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-bold text-xs shrink-0">
                  {verticals.length} Verticals
                </span>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">{dept.description}</p>

              {/* Mapped Verticals Pill Grid */}
              <div className="space-y-1.5 pt-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Mapped Vertical Categories:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {verticals.map((v) => (
                    <Link
                      key={v.id}
                      to={`/verticals/${v.id}`}
                      className="px-2.5 py-1 rounded-xl bg-slate-50 hover:bg-blue-50 hover:text-blue-700 text-slate-700 font-bold text-xs border border-slate-200 transition-colors flex items-center gap-1"
                    >
                      <span>{v.vertical_name.split('(')[0]}</span>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Department Head & Counselor Summary */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Department Head</span>
                  <span className="font-bold text-slate-800">{dept.head_user?.name || 'Academic Dean'}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Counselor Team</span>
                  <span className="font-bold text-blue-700">{dept.counselor_count || 4} Counselors</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
