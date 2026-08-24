import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import {
  UserSquare2,
  Users,
  Award,
  Layers,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Star
} from 'lucide-react';
import { Modal } from '../components/common/Modal';

export function CounselorManagementPage() {
  const { showToast } = useToast();
  const [counselors, setCounselors] = useState([]);
  const [verticals, setVerticals] = useState([]);
  const [loading, setLoading] = useState(true);

  // Assign Verticals Modal State
  const [selectedCounselor, setSelectedCounselor] = useState(null);
  const [selectedVerticalIds, setSelectedVerticalIds] = useState([]);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [cRes, vRes] = await Promise.all([
          api.getCounselors(),
          api.getVerticals()
        ]);
        setCounselors(cRes || []);
        setVerticals(vRes.verticals || []);
      } catch (err) {
        console.error('Failed to load counselor team', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const openAssignModal = (counselor) => {
    setSelectedCounselor(counselor);
    const assigned = Array.isArray(counselor.assigned_verticals)
      ? counselor.assigned_verticals
      : JSON.parse(counselor.assigned_verticals || '[]');
    setSelectedVerticalIds(assigned);
    setIsAssignModalOpen(true);
  };

  const toggleVertical = (vId) => {
    setSelectedVerticalIds(prev =>
      prev.includes(vId) ? prev.filter(id => id !== vId) : [...prev, vId]
    );
  };

  const handleSaveAssignment = async () => {
    if (!selectedCounselor) return;
    try {
      await api.assignVerticals(selectedCounselor.id, selectedVerticalIds);
      showToast('Verticals successfully assigned to counselor!', 'success');
      setCounselors(prev =>
        prev.map(c =>
          c.id === selectedCounselor.id
            ? {
                ...c,
                assigned_verticals: JSON.stringify(selectedVerticalIds),
                assigned_verticals_list: verticals
                  .filter(v => selectedVerticalIds.includes(v.id))
                  .map(v => ({ id: v.id, vertical_name: v.vertical_name, category_type: v.category_type }))
              }
            : c
        )
      );
      setIsAssignModalOpen(false);
    } catch (err) {
      showToast('Failed to assign verticals', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Counselor Team & Specializations
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-extrabold text-xs">
              {counselors.length} Counselors
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Department-mapped counselors, assigned vertical portfolios, student conversion rates, and ratings.
          </p>
        </div>
      </div>

      {/* Counselors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {counselors.map((c) => {
          const assignedList = c.assigned_verticals_list || [];
          return (
            <div
              key={c.id}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={c.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${c.name}`}
                      alt=""
                      className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 object-cover"
                    />
                    <div>
                      <h4 className="font-extrabold text-base text-slate-900 leading-tight">{c.name}</h4>
                      <p className="text-xs font-semibold text-blue-700">{c.department_name}</p>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{c.expertise_level}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg text-amber-800 text-xs font-extrabold shrink-0">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>{c.rating || 4.9}</span>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-2 mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Conversion Rate</span>
                    <span className="text-sm font-black text-emerald-600">{c.conversion_rate}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Students Handled</span>
                    <span className="text-sm font-bold text-slate-800">{c.students_handled || 350}+</span>
                  </div>
                </div>

                {/* Assigned Verticals Tags */}
                <div className="mt-3 space-y-1.5">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    Assigned Streams ({assignedList.length}):
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {assignedList.map((v) => (
                      <span
                        key={v.id}
                        className="px-2 py-0.5 rounded-md bg-blue-50 text-[10px] font-bold text-blue-800 border border-blue-100"
                      >
                        {v.vertical_name.split('(')[0]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="pt-3 border-t border-slate-100">
                <button
                  onClick={() => openAssignModal(c)}
                  className="w-full py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Assign / Edit Verticals</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* ASSIGN VERTICALS MODAL */}
      <Modal
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        title={`Assign Verticals: ${selectedCounselor?.name}`}
        maxWidth="max-w-3xl"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-500">
            Select the vertical exam categories that <strong>{selectedCounselor?.name}</strong> can create pitches and receive leads for.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 max-h-[400px] overflow-y-auto custom-scrollbar p-1">
            {verticals.map((v) => {
              const isChecked = selectedVerticalIds.includes(v.id);
              return (
                <div
                  key={v.id}
                  onClick={() => toggleVertical(v.id)}
                  className={`cursor-pointer p-3 rounded-xl border transition-all text-xs flex items-center justify-between ${
                    isChecked
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-bold'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="truncate pr-2">{v.vertical_name}</span>
                  <div
                    className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 border ${
                      isChecked ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300'
                    }`}
                  >
                    {isChecked && <CheckCircle2 className="w-3 h-3" />}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-600">
              {selectedVerticalIds.length} Verticals Selected
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setIsAssignModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveAssignment}
                className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20"
              >
                Save Vertical Portfolio
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
