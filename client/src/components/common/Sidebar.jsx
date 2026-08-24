import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import {
  LayoutDashboard,
  Layers,
  Wand2,
  FileSpreadsheet,
  Trophy,
  BarChart3,
  Users,
  Building2,
  UserSquare2,
  ChevronDown,
  Sparkles,
  PhoneCall,
  Flame,
  Radio,
  Calculator,
  X
} from 'lucide-react';

export function Sidebar({ isOpen, onClose }) {
  const { user } = useAuth();
  const location = useLocation();
  const [departments, setDepartments] = useState([]);
  const [deptOpen, setDeptOpen] = useState(true);

  useEffect(() => {
    async function loadDepts() {
      try {
        const list = await api.getDepartments();
        setDepartments(list);
      } catch (err) {
        console.error('Failed to load departments', err);
      }
    }
    loadDepts();
  }, []);

  const navItems = [
    { label: 'AI Recommendation Studio', path: '/recommendation-studio', icon: Sparkles, badge: 'Flow A & B', highlight: true },
    { label: 'PW Admissions Dashboard', path: '/', icon: LayoutDashboard, exact: true },
    { label: 'PW Pitch Builder Wizard', path: '/pitch-builder', icon: Wand2, badge: 'Teleprompter' },
    { label: 'PW Running Batches (22+)', path: '/pw-batches', icon: Flame, badge: 'pw.live' },
    { label: 'All 30 PW Verticals', path: '/verticals', icon: Layers },
    { label: 'PW Toppers Wall of Fame', path: '/toppers', icon: Trophy },
    { label: 'PW Market & Reach Analytics', path: '/market-analysis', icon: BarChart3 },
    { label: 'PW Admissions Lead CRM', path: '/leads', icon: PhoneCall },
    { label: 'Generated Pitches Log', path: '/pitches', icon: FileSpreadsheet },
    { label: 'PW Counselors Team', path: '/counselors', icon: UserSquare2 },
    { label: '8 PW Academic Depts', path: '/departments', icon: Building2 },
    { label: 'Performance Reports', path: '/reports', icon: BarChart3, roleRequired: ['super_admin', 'dept_head'] }
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-slate-900 text-slate-300 flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-orange-500 flex items-center justify-center text-white font-black text-base shadow-md shadow-orange-500/30">
              PW
            </div>
            <div>
              <h2 className="font-black text-sm text-white leading-tight">Physics Wallah</h2>
              <p className="text-[10px] text-orange-400 font-bold uppercase tracking-wider">Admissions Platform</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white lg:hidden">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-6">
          {/* Main Links */}
          <div className="space-y-1">
            <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">PW Counselor Modules</p>
            {navItems.map((item) => {
              if (item.roleRequired && !item.roleRequired.includes(user?.role)) {
                return null;
              }
              const Icon = item.icon;
              const isActive = item.exact ? location.pathname === item.path : location.pathname.startsWith(item.path);

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => onClose && onClose()}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? item.highlight
                        ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                        : 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                      : item.highlight
                      ? 'text-orange-300 hover:bg-orange-950/40 hover:text-orange-200'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 shrink-0 ${item.highlight && !isActive ? 'text-orange-400' : ''}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : item.highlight
                          ? 'bg-orange-500/20 text-orange-300 border border-orange-400/30'
                          : 'bg-blue-500/20 text-blue-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* 8 Academic Departments Dropdown */}
          <div className="space-y-1">
            <button
              onClick={() => setDeptOpen(!deptOpen)}
              className="w-full flex items-center justify-between px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-white"
            >
              <span>PW Academic Depts (8)</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${deptOpen ? 'rotate-180' : ''}`} />
            </button>

            {deptOpen && (
              <div className="space-y-0.5 pl-2 pt-1">
                {departments.map((dept) => (
                  <NavLink
                    key={dept.id}
                    to={`/verticals?department=${dept.id}`}
                    onClick={() => onClose && onClose()}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                        location.search.includes(`department=${dept.id}`)
                          ? 'bg-slate-800 text-orange-400 font-bold'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                      }`
                    }
                  >
                    <span className="truncate">{dept.name.split('(')[0]}</span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {dept.vertical_count || 4}
                    </span>
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* User Card in Footer */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-3 px-2 py-1.5">
            <img
              src={user?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'User'}`}
              alt=""
              className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-white truncate">{user?.name}</p>
              <p className="text-[10px] text-orange-400 capitalize truncate">
                PW Counselor • {user?.department_name ? user.department_name.split(' ')[0] : 'Head Office'}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
