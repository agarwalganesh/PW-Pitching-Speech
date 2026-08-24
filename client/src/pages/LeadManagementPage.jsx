import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import { Link } from 'react-router-dom';
import { AddLeadModal } from '../components/leads/AddLeadModal';
import {
  PhoneCall,
  Search,
  Plus,
  Filter,
  User,
  Calendar,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  Briefcase,
  LayoutGrid,
  ListFilter,
  Flame,
  ChevronRight
} from 'lucide-react';
import { StatusBadge } from '../components/common/Badge';

export function LeadManagementPage() {
  const { showToast } = useToast();
  const [leads, setLeads] = useState([]);
  const [verticals, setVerticals] = useState([]);
  const [counselors, setCounselors] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' | 'table'
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    async function loadCRM() {
      setLoading(true);
      try {
        const [leadsRes, vRes, cRes] = await Promise.all([
          api.getLeads({ status: statusFilter, search }),
          api.getVerticals(),
          api.getCounselors()
        ]);
        setLeads(leadsRes.leads || []);
        setVerticals(vRes.verticals || []);
        setCounselors(cRes || []);
      } catch (err) {
        console.error('Failed to load CRM leads', err);
      } finally {
        setLoading(false);
      }
    }
    loadCRM();
  }, [statusFilter, search]);

  const handleStatusUpdate = async (leadId, newStatus) => {
    try {
      await api.updateLead(leadId, { status: newStatus });
      setLeads(prev =>
        prev.map(l => (l.id === leadId ? { ...l, status: newStatus } : l))
      );
      showToast(`Lead moved to '${newStatus}' stage`, 'success');
    } catch (err) {
      showToast('Failed to update lead status', 'error');
    }
  };

  const handleCounselorAssign = async (leadId, counselorId) => {
    try {
      await api.updateLead(leadId, { assigned_counselor_id: counselorId });
      const c = counselors.find(cItem => cItem.id === counselorId);
      setLeads(prev =>
        prev.map(l => (l.id === leadId ? { ...l, assigned_counselor_id: counselorId, counselor_name: c ? c.name : 'Counselor' } : l))
      );
      showToast('Counselor assigned successfully', 'success');
    } catch (err) {
      showToast('Failed to assign counselor', 'error');
    }
  };

  const stages = [
    { key: 'New', label: 'New Inquiries', color: 'border-blue-300 bg-blue-50/40 text-blue-900', badge: 'bg-blue-100 text-blue-800' },
    { key: 'Contacted', label: 'Contacted', color: 'border-cyan-300 bg-cyan-50/40 text-cyan-900', badge: 'bg-cyan-100 text-cyan-800' },
    { key: 'Interested', label: 'Pitched / Interested', color: 'border-amber-300 bg-amber-50/40 text-amber-900', badge: 'bg-amber-100 text-amber-800' },
    { key: 'Enrolled', label: 'Enrolled & Converted', color: 'border-emerald-300 bg-emerald-50/40 text-emerald-900', badge: 'bg-emerald-100 text-emerald-800' },
    { key: 'Lost', label: 'Lost / Closed', color: 'border-rose-300 bg-rose-50/40 text-rose-900', badge: 'bg-rose-100 text-rose-800' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Admissions Lead Pipeline (CRM)
            </h1>
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-black text-xs">
              {leads.length} Active Leads
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Visual Kanban and table view for tracking admissions inquiries from discovery to confirmed enrollment.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View Toggle */}
          <div className="flex items-center p-1 rounded-xl bg-slate-200/80 text-xs font-bold">
            <button
              onClick={() => setViewMode('kanban')}
              className={`p-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                viewMode === 'kanban' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Kanban</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                viewMode === 'table' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span>Table</span>
            </button>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-transform transform active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student name, parent, phone number, or city..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 font-medium"
          />
        </div>
      </div>

      {/* KANBAN BOARD VIEW */}
      {viewMode === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 items-start">
          {stages.map((stage) => {
            const stageLeads = leads.filter(l => l.status === stage.key);
            return (
              <div
                key={stage.key}
                className="bg-slate-100/70 border border-slate-200 rounded-3xl p-3.5 space-y-3 min-h-[500px]"
              >
                {/* Stage Header */}
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-xs text-slate-800 tracking-tight">{stage.label}</span>
                  </div>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${stage.badge}`}>
                    {stageLeads.length}
                  </span>
                </div>

                {/* Stage Lead Cards */}
                <div className="space-y-2.5">
                  {stageLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:shadow-md transition-all space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-1">
                        <div>
                          <h4 className="font-extrabold text-xs text-slate-900 leading-tight">
                            {lead.student_name}
                          </h4>
                          <p className="text-[10px] text-slate-400">{lead.current_grade}</p>
                        </div>
                        <span className="text-[9px] font-extrabold bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded">
                          {lead.vertical_name?.split('(')[0] || 'Aspirant'}
                        </span>
                      </div>

                      <div className="text-[11px] text-slate-600 space-y-0.5">
                        <p className="flex items-center gap-1 text-[10px] text-slate-500">
                          <User className="w-3 h-3 text-slate-400" />
                          <span>Parent: {lead.parent_name}</span>
                        </p>
                        <p className="flex items-center gap-1 text-[10px] text-slate-500">
                          <Phone className="w-3 h-3 text-slate-400" />
                          <span>{lead.phone}</span>
                        </p>
                      </div>

                      {/* Counselor & Move Stage Dropdown */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-1 text-[10px]">
                        <select
                          value={lead.status}
                          onChange={(e) => handleStatusUpdate(lead.id, e.target.value)}
                          className="font-bold text-slate-700 bg-slate-50 p-1 rounded-lg border border-slate-200 text-[10px]"
                        >
                          {stages.map(s => (
                            <option key={s.key} value={s.key}>Move: {s.key}</option>
                          ))}
                        </select>

                        <Link
                          to={`/pitch-builder?leadId=${lead.id}&verticalId=${lead.interested_vertical_id}`}
                          className="px-2 py-1 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-[10px] flex items-center gap-0.5 shadow-xs"
                        >
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>Pitch</span>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-3.5 px-4">Student Profile</th>
                  <th className="py-3.5 px-4">Interested Vertical</th>
                  <th className="py-3.5 px-4">Assigned Counselor</th>
                  <th className="py-3.5 px-4">Stage Status</th>
                  <th className="py-3.5 px-4">Source & Notes</th>
                  <th className="py-3.5 px-4 text-right">Quick Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-extrabold text-slate-900 text-sm">{lead.student_name}</div>
                      <div className="text-[11px] text-slate-500">Parent: {lead.parent_name}</div>
                      <div className="text-[11px] text-slate-600 font-medium">{lead.phone}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-bold text-blue-700">{lead.vertical_name}</span>
                      <div className="text-[10px] text-slate-400">{lead.current_grade || 'Class 11/12'}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={lead.assigned_counselor_id || ''}
                        onChange={(e) => handleCounselorAssign(lead.id, e.target.value)}
                        className="text-xs font-semibold p-1 rounded-lg border border-slate-200 bg-white"
                      >
                        <option value="">Select Counselor</option>
                        {counselors.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusUpdate(lead.id, e.target.value)}
                        className="text-[11px] font-bold p-1.5 rounded-lg border border-slate-200 bg-white"
                      >
                        {stages.map((s) => (
                          <option key={s.key} value={s.key}>
                            {s.key}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="py-3.5 px-4 max-w-xs">
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                        {lead.source}
                      </span>
                      {lead.notes && (
                        <p className="text-[11px] text-slate-600 italic truncate mt-1">{lead.notes}</p>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <Link
                        to={`/pitch-builder?leadId=${lead.id}&verticalId=${lead.interested_vertical_id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-xs transition-all"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Launch Pitch</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AddLeadModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onLeadAdded={(newLead) => setLeads(prev => [newLead, ...prev])}
      />
    </div>
  );
}
