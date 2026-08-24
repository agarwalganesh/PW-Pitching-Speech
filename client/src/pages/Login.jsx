import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import {
  Sparkles,
  Lock,
  Mail,
  Shield,
  UserCheck,
  ArrowRight,
  CheckCircle2,
  Flame
} from 'lucide-react';

export function Login() {
  const { login, switchDemoUser } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [email, setEmail] = useState('alakh@pw.live');
  const [password, setPassword] = useState('Password@123');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      showToast('Logged in successfully', 'success');
      navigate('/');
    } catch (err) {
      showToast(err.message || 'Login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (demoEmail) => {
    setLoading(true);
    try {
      await switchDemoUser(demoEmail);
      showToast('Logged in as test persona!', 'success');
      navigate('/');
    } catch (err) {
      showToast('Quick login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const quickPersonas = [
    {
      name: 'Alakh Pandey Sir',
      role: 'Founder & Super Admin',
      email: 'alakh@pw.live',
      desc: 'Full Access across all 30 PW streams & Analytics'
    },
    {
      name: 'Rajwant Singh Sir',
      role: 'JEE Admissions Head',
      email: 'rajwant@pw.live',
      desc: 'Engineering Dept, Batches & Counselor Performance'
    },
    {
      name: 'Priya Sharma',
      role: 'PW Admissions Counselor',
      email: 'counselor@pw.live',
      desc: 'Pitch Builder, Lead CRM, Audio Teleprompter & Batches'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10 space-y-2">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-orange-500 text-white font-black text-2xl shadow-xl shadow-orange-500/30 mb-2">
          PW
        </div>
        <h2 className="text-3xl font-black tracking-tight text-white">
          Physics Wallah
        </h2>
        <p className="text-xs text-orange-400 font-extrabold uppercase tracking-wider">
          Official Counselor & Admissions Platform
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg relative z-10 px-4">
        <div className="bg-slate-900/90 backdrop-blur-xl py-8 px-6 sm:px-10 rounded-3xl border border-slate-800 shadow-2xl space-y-6">
          {/* Main Credentials Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-black uppercase text-slate-300 mb-1.5">
                PW Counselor Email ID
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. alakh@pw.live or counselor@pw.live"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-white text-xs placeholder-slate-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password (e.g. Password@123)"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-white text-xs placeholder-slate-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs shadow-lg shadow-orange-500/30 transition-all flex items-center justify-center gap-2 transform active:scale-95 cursor-pointer"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In to PW Platform'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* 1-Click Fast Login Personas */}
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-orange-400" />
                <span>1-Click Test Personas (Instant Access)</span>
              </span>
            </div>

            <div className="space-y-2">
              {quickPersonas.map((p) => (
                <button
                  key={p.email}
                  type="button"
                  onClick={() => handleQuickLogin(p.email)}
                  disabled={loading}
                  className="w-full p-3 rounded-2xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 hover:border-orange-500/50 text-left transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-white group-hover:text-orange-400 transition-colors">
                        {p.name}
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30">
                        {p.role}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">{p.desc}</p>
                  </div>
                  <UserCheck className="w-4 h-4 text-slate-500 group-hover:text-orange-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
