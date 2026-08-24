import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Plus, CheckCircle2 } from 'lucide-react';

export function AddEditPWBatchModal({ isOpen, onClose, onBatchSaved, existingBatch }) {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    batch_name: existingBatch?.batch_name || '',
    target_exam: existingBatch?.target_exam || 'JEE Main + Advanced',
    target_class: existingBatch?.target_class || '12th',
    duration: existingBatch?.duration || '1 Year',
    original_fees: existingBatch?.original_fees || 14999,
    discounted_fees: existingBatch?.discounted_fees || 6499,
    scholarship_range: existingBatch?.scholarship_range || '25%-75%',
    language: existingBatch?.language || 'Hindi + English',
    mode: existingBatch?.mode || 'Online + Offline',
    teacher_names: Array.isArray(existingBatch?.teacher_names) ? existingBatch.teacher_names.join(', ') : 'Alakh Pandey, Senior Faculty',
    description: existingBatch?.description || '',
    success_rate: existingBatch?.success_rate || 88.0
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...formData,
        original_fees: parseFloat(formData.original_fees),
        discounted_fees: parseFloat(formData.discounted_fees),
        success_rate: parseFloat(formData.success_rate),
        teacher_names: JSON.stringify(formData.teacher_names.split(',').map(t => t.trim())),
        features: JSON.stringify(['DPP with Video Solutions', 'All India Test Series', 'Doubt Solving']),
        last_year_toppers: JSON.stringify([{ name: 'Batch Topper', rank: 'Top Rank', score: 'Top Percentile' }])
      };

      if (existingBatch) {
        const res = await api.updatePWBatch(existingBatch.batch_id, payload);
        showToast('PW Batch updated successfully', 'success');
        if (onBatchSaved) onBatchSaved(res.batch);
      } else {
        const res = await api.createPWBatch(payload);
        showToast('New PW Batch added to competitor database', 'success');
        if (onBatchSaved) onBatchSaved(res.batch);
      }
      onClose();
    } catch (err) {
      showToast(err.message || 'Failed to save batch', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={existingBatch ? 'Edit PW Competitor Batch' : 'Add New PW Competitor Batch (Admin)'}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Batch Name *</label>
            <input
              type="text"
              required
              value={formData.batch_name}
              onChange={(e) => setFormData({ ...formData, batch_name: e.target.value })}
              placeholder="e.g. LAKSHYA JEE 2026"
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Target Examination *</label>
            <input
              type="text"
              required
              value={formData.target_exam}
              onChange={(e) => setFormData({ ...formData, target_exam: e.target.value })}
              placeholder="e.g. JEE Main + Advanced"
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Target Class *</label>
            <input
              type="text"
              required
              value={formData.target_class}
              onChange={(e) => setFormData({ ...formData, target_class: e.target.value })}
              placeholder="e.g. 11th / 12th / Dropper"
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Duration</label>
            <input
              type="text"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              placeholder="e.g. 1 Year / 2 Years"
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Original Fees (₹)</label>
            <input
              type="number"
              required
              value={formData.original_fees}
              onChange={(e) => setFormData({ ...formData, original_fees: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Discounted Fees (₹)</label>
            <input
              type="number"
              required
              value={formData.discounted_fees}
              onChange={(e) => setFormData({ ...formData, discounted_fees: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Faculty Names (Comma-separated)</label>
            <input
              type="text"
              value={formData.teacher_names}
              onChange={(e) => setFormData({ ...formData, teacher_names: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Estimated Success Rate (%)</label>
            <input
              type="number"
              step="0.1"
              value={formData.success_rate}
              onChange={(e) => setFormData({ ...formData, success_rate: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Description / Notes</label>
          <textarea
            rows={2}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Key batch positioning notes for counselor reference"
            className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium"
          />
        </div>

        <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-md shadow-orange-500/20"
          >
            {loading ? 'Saving...' : existingBatch ? 'Update Batch' : 'Add Batch'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
