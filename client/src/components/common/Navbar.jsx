import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { RoleSwitcher } from './RoleSwitcher';
import { Sparkles, LogOut, Bell, Menu, GraduationCap, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Navbar({ onToggleSidebar, onOpenAiRecommender }) {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 lg:px-8 py-3 transition-all">
      <div className="flex items-center justify-between gap-4">
        {/* Left branding & mobile menu toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-orange-500 flex items-center justify-center shadow-md shadow-orange-500/20 text-white font-black text-xl">
              PW
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight text-slate-900 font-sans">Physics Wallah</span>
                <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded bg-orange-500 text-white tracking-widest">Counselor</span>
              </div>
              <p className="text-[10px] text-slate-500 font-bold">Official Admissions & Pitching Platform</p>
            </div>
          </Link>
        </div>

        {/* Right action utilities */}
        <div className="flex items-center gap-3">
          {/* AI Match Recommender button */}
          <button
            onClick={onOpenAiRecommender}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-md shadow-orange-500/20 text-xs font-bold transition-all transform active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Student Match</span>
          </button>

          {/* Persona Switcher */}
          <RoleSwitcher />

          {/* User Profile avatar & Logout */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
            <img
              src={user?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'User'}`}
              alt=""
              className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200"
            />
            <div className="hidden xl:block text-left">
              <p className="text-xs font-bold text-slate-800 leading-none">{user?.name}</p>
              <p className="text-[10px] text-orange-600 font-bold mt-0.5">PW Admissions Desk</p>
            </div>

            <button
              onClick={logout}
              title="Logout"
              className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
