import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { UserCheck, ChevronDown, ShieldAlert } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export function RoleSwitcher() {
  const { user, switchDemoUser } = useAuth();
  const { showToast } = useToast();
  const [demoUsers, setDemoUsers] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    async function loadDemoUsers() {
      try {
        const list = await api.getDemoUsers();
        setDemoUsers(list);
      } catch (err) {
        console.error('Failed to load demo users', err);
      }
    }
    loadDemoUsers();
  }, []);

  const handleSelect = async (demoUser) => {
    try {
      await switchDemoUser(demoUser.email);
      setIsOpen(false);
      showToast(`Switched view to ${demoUser.name} (${demoUser.role})`, 'success');
    } catch (err) {
      showToast('Failed to switch user role', 'error');
    }
  };

  const getRoleBadge = (role) => {
    if (role === 'super_admin') return 'bg-amber-100 text-amber-800';
    if (role === 'dept_head') return 'bg-purple-100 text-purple-800';
    return 'bg-blue-100 text-blue-800';
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-blue-300 bg-white hover:bg-blue-50/50 shadow-sm transition-all text-xs font-semibold text-slate-700"
      >
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="hidden md:inline text-slate-500 font-normal">Active Role:</span>
        <span className="capitalize text-slate-800 font-bold">{user?.role?.replace('_', ' ')}</span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
            <div className="px-3 py-2 border-b border-slate-100 mb-1">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Switch Persona / Test Role</p>
            </div>
            <div className="max-h-72 overflow-y-auto custom-scrollbar space-y-1">
              {demoUsers.map((dUser) => {
                const isSelected = user?.email === dUser.email;
                return (
                  <button
                    key={dUser.id}
                    onClick={() => handleSelect(dUser)}
                    className={`w-full text-left p-2.5 rounded-xl text-xs flex items-center justify-between transition-colors ${
                      isSelected ? 'bg-blue-50/80 border border-blue-200 text-blue-900' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <img src={dUser.avatar_url} alt="" className="w-7 h-7 rounded-full bg-slate-100" />
                      <div>
                        <p className="font-bold text-slate-800 leading-tight">{dUser.name}</p>
                        <p className="text-[10px] text-slate-400">{dUser.department_name}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${getRoleBadge(dUser.role)}`}>
                      {dUser.role.replace('_', ' ')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
