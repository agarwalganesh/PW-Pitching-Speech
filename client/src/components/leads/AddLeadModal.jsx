import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { User, Phone, Mail, GraduationCap, MapPin, Layers, DollarSign } from 'lucide-react';

export function AddLeadModal({ isOpen, onClose, onLeadAdded }) {
  const { showToast } = useToast();
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [currentGrade, setCurrentGrade] = useState('Class 11');
  const [city, setCity] = useState('');
  const [interestedVerticalId, setInterestedVerticalId] = useState('');
  const [source, setSource] = useState('Direct Walk-in');
  const [estimatedBudget, setEstimatedBudget] = useState('50000');
  const [notes, setNotes] = useState('');
  const [verticals, setVerticals] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadVerticals() {
      try {
        const res = await api.getVerticals();
        setVerticals(res.verticals || []);
        if (res.verticals?.length > 0) {
          setInterestedVerticalId(res.verticals[0].id);
        }
      } catch (err) {
        console.error('Failed to load verticals', err);
      }
    }
    if (isOpen) loadVerticals();
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!studentName || !parentName || !phone) {
      showToast('Student name, parent name, and phone are required', 'error');
      return;
    }

    try {
      setLoading(true);
      const created = await api.createLead({
        student_name: studentName,
        parent_name: parentName,
        phone,
        email,
        current_grade: currentGrade,
        city,
        interested_vertical_id: interestedVerticalId,
        source,
        estimated_budget: Number(estimatedBudget),
        notes,
        status: 'New'
      });

      showToast('New lead added to CRM pipeline!', 'success');
      onLeadAdded && onLeadAdded(created);
      onClose();
    } catch (err) {
      showToast(err.message || 'Failed to add lead', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Prospective Lead" maxWidth="max-w-2xl">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-blue-600" />
              Student Name *
            </label>
            <input
              type="text"
              required
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g. Rahul Gupta"
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-blue-600" />
              Parent Name *
            </label>
            <input
              type="text"
              required
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              placeholder="e.g. Ramesh Gupta"
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              Phone / Mobile *
            </label>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +91 98765 43210"
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-blue-600" />
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. rahul@example.com"
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
              Current Class / Degree
            </label>
            <input
              type="text"
              value={currentGrade}
              onChange={(e) => setCurrentGrade(e.target.value)}
              placeholder="e.g. Class 12 PCM"
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              City / State
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Lucknow, UP"
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-blue-600" />
              Interested Vertical
            </label>
            <select
              value={interestedVerticalId}
              onChange={(e) => setInterestedVerticalId(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white"
            >
              {verticals.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.vertical_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Lead Source</label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white"
            >
              <option value="Direct Walk-in">Direct Walk-in / Center Visit</option>
              <option value="Website Form">Website Form Inquiry</option>
              <option value="Instagram / Meta Ad">Instagram / Meta Ad Campaign</option>
              <option value="Topper Seminar">Topper Seminar / Workshop</option>
              <option value="School Outreach">School Outreach Program</option>
              <option value="Referral">Word-of-Mouth Referral</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Inquiry Background / Notes</label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Student inquiring for 2-year classroom batch. Interested in scholarship test."
            className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
          />
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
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
            className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20"
          >
            {loading ? 'Adding...' : 'Add Lead to Pipeline'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
