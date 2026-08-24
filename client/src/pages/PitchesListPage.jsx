import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import { Link } from 'react-router-dom';
import {
  FileSpreadsheet,
  Search,
  Share2,
  Calendar,
  DollarSign,
  User,
  CheckCircle2,
  ExternalLink,
  Phone,
  Sparkles
} from 'lucide-react';
import { StatusBadge } from '../components/common/Badge';

export function PitchesListPage() {
  const { showToast } = useToast();
  const [pitches, setPitches] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPitches() {
      setLoading(true);
      try {
        const res = await api.getPitches({
          status: statusFilter,
          search
        });
        setPitches(res.pitches || []);
      } catch (err) {
        console.error('Failed to load pitches', err);
      } finally {
        setLoading(false);
      }
    }
    loadPitches();
  }, [statusFilter, search]);

  const handleStatusChange = async (pitchId, newStatus) => {
    try {
      await api.updatePitchStatus(pitchId, { status: newStatus });
      setPitches(prev =>
        prev.map(p => (p.id === pitchId ? { ...p, status: newStatus } : p))
      );
      showToast(`Pitch status marked as ${newStatus}`, 'success');
    } catch (err) {
      showToast('Failed to update status', 'error');
    }
  };

  const handleShareWhatsApp = async (pitchId) => {
    try {
      const res = await api.sharePitch(pitchId, 'whatsapp');
      window.open(res.whatsappUrl, '_blank');
      showToast('WhatsApp link opened', 'success');
    } catch (err) {
      showToast('Failed to share pitch', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Pitches & Presentations Log</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-extrabold text-xs">
              {pitches.length} Total
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Track presented student proposals, conversions, WhatsApp follow-ups, and student views.
          </p>
        </div>

        <Link
          to="/pitch-builder"
          className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-md shadow-orange-500/20 flex items-center gap-2 self-start md:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          <span>New Pitch</span>
        </Link>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student name, parent name, or contact number..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white font-medium"
          >
            <option value="all">All Pitch Statuses</option>
            <option value="Presented">Presented</option>
            <option value="Sent_WhatsApp">Sent via WhatsApp</option>
            <option value="Converted">Converted (Enrolled)</option>
            <option value="Follow_Up_Scheduled">Follow Up Scheduled</option>
            <option value="Declined">Declined</option>
          </select>
        </div>
      </div>

      {/* Pitches Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="text-center py-16">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-slate-400 font-bold mt-2">Loading pitches...</p>
          </div>
        ) : pitches.length === 0 ? (
          <div className="text-center py-16 p-4">
            <FileSpreadsheet className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h4 className="text-sm font-bold text-slate-800">No Pitches Found</h4>
            <p className="text-xs text-slate-400 mt-1">Create your first pitch using the Pitch Builder.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-3.5 px-4">Student / Parent</th>
                  <th className="py-3.5 px-4">Exam Vertical</th>
                  <th className="py-3.5 px-4">Quoted Fee & EMI</th>
                  <th className="py-3.5 px-4">Counselor</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Created Date</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {pitches.map((pitch) => (
                  <tr key={pitch.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-extrabold text-slate-900">{pitch.student_name}</div>
                      <div className="text-[11px] text-slate-500">
                        Parent: {pitch.parent_name} • {pitch.contact}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-bold text-blue-700">{pitch.vertical_name}</span>
                      <div className="text-[10px] text-slate-400 capitalize">Lang: {pitch.language}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-black text-slate-900">₹{pitch.fee_quoted?.toLocaleString('en-IN')}</span>
                      <div className="text-[10px] text-emerald-600 font-medium">{pitch.emi_selected}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-slate-800">{pitch.counselor_name}</span>
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={pitch.status}
                        onChange={(e) => handleStatusChange(pitch.id, e.target.value)}
                        className="text-[11px] font-bold p-1 rounded-lg border border-slate-200 bg-white"
                      >
                        <option value="Presented">Presented</option>
                        <option value="Sent_WhatsApp">Sent WhatsApp</option>
                        <option value="Converted">Converted (Enrolled)</option>
                        <option value="Follow_Up_Scheduled">Follow-Up</option>
                        <option value="Declined">Declined</option>
                      </select>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500">
                      {new Date(pitch.created_at).toLocaleDateString('en-IN')}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/pitch-view/${pitch.id}`}
                          title="View Parent Portal Pitch Deck"
                          className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => handleShareWhatsApp(pitch.id)}
                          title="Share to WhatsApp"
                          className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
