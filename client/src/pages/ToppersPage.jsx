import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { TopperCard } from '../components/toppers/TopperCard';
import { Modal } from '../components/common/Modal';
import {
  Trophy,
  Search,
  Plus,
  Filter,
  Sparkles,
  Award,
  Video,
  CheckCircle2
} from 'lucide-react';

export function ToppersPage() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [toppers, setToppers] = useState([]);
  const [verticals, setVerticals] = useState([]);
  const [selectedVertical, setSelectedVertical] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Add Topper Modal State (Flow 2)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [newRank, setNewRank] = useState('');
  const [newExamName, setNewExamName] = useState('');
  const [newBatchName, setNewBatchName] = useState('Super 30 Intensive Batch');
  const [newYear, setNewYear] = useState('2025');
  const [newVerticalId, setNewVerticalId] = useState('');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newTestimonial, setNewTestimonial] = useState('');
  const [newCollegePlaced, setNewCollegePlaced] = useState('');
  const [newSalaryPackage, setNewSalaryPackage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [tRes, vRes] = await Promise.all([
          api.getToppers({
            vertical_id: selectedVertical,
            year: selectedYear,
            search
          }),
          api.getVerticals()
        ]);
        setToppers(tRes.toppers || []);
        setVerticals(vRes.verticals || []);
        if (vRes.verticals?.length > 0 && !newVerticalId) {
          setNewVerticalId(vRes.verticals[0].id);
        }
      } catch (err) {
        console.error('Failed to load toppers', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [selectedVertical, selectedYear, search]);

  const handleAddTopper = async (e) => {
    e.preventDefault();
    if (!newStudentName || !newRank || !newVerticalId) {
      showToast('Student name, rank, and vertical are required', 'error');
      return;
    }

    try {
      setIsSubmitting(true);
      const created = await api.addTopper({
        vertical_id: newVerticalId,
        student_name: newStudentName,
        rank: newRank,
        exam_name: newExamName || 'All India Entrance',
        batch_name: newBatchName,
        year: Number(newYear),
        photo_url: newPhotoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
        testimonial: newTestimonial || 'Faculty mentorship and mock exams were the turning point in my preparation.',
        college_placed: newCollegePlaced || 'Premier National Institute',
        salary_package: newSalaryPackage || 'High Placement Track',
        is_featured: 1
      });

      showToast('New topper added to showcase!', 'success');
      setToppers(prev => [created, ...prev]);
      setIsAddModalOpen(false);
      // Reset
      setNewStudentName('');
      setNewRank('');
    } catch (err) {
      showToast(err.message || 'Failed to add topper', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isSuperAdmin = user?.role === 'super_admin' || user?.role === 'dept_head';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Topper Wall of Fame
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-extrabold text-xs">
              {toppers.length} Proven Rankers
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Real rankers, video testimonials, and placement packages across all 30 exam streams.
          </p>
        </div>

        {isSuperAdmin && (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md shadow-blue-500/20 flex items-center gap-1.5 self-start md:self-auto transition-transform transform active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Topper (Admin Flow)</span>
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student name, rank (e.g. AIR 01), or college..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Vertical Filter */}
          <select
            value={selectedVertical}
            onChange={(e) => setSelectedVertical(e.target.value)}
            className="py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white font-medium max-w-[200px]"
          >
            <option value="all">All 30 Verticals</option>
            {verticals.map((v) => (
              <option key={v.id} value={v.id}>
                {v.vertical_name}
              </option>
            ))}
          </select>

          {/* Year Filter */}
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white font-medium"
          >
            <option value="all">All Years</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
          </select>
        </div>
      </div>

      {/* Toppers Grid */}
      {loading ? (
        <div className="text-center py-20">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-400 font-bold mt-2">Loading topper showcase...</p>
        </div>
      ) : toppers.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-6">
          <Trophy className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h4 className="text-sm font-bold text-slate-800">No Toppers Found</h4>
          <p className="text-xs text-slate-400 mt-1">Try selecting another vertical filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {toppers.map((topper) => (
            <TopperCard key={topper.id} topper={topper} />
          ))}
        </div>
      )}

      {/* ADMIN FLOW 2: ADD TOPPER MODAL */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Admin: Add Topper to Proof Showcase">
        <form onSubmit={handleAddTopper} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Student Full Name *</label>
              <input
                type="text"
                required
                value={newStudentName}
                onChange={(e) => setNewStudentName(e.target.value)}
                placeholder="e.g. Chirag Bansal"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">All India Rank / Score *</label>
              <input
                type="text"
                required
                value={newRank}
                onChange={(e) => setNewRank(e.target.value)}
                placeholder="e.g. AIR 03 / 99.98 %ile"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Exam Name</label>
              <input
                type="text"
                value={newExamName}
                onChange={(e) => setNewExamName(e.target.value)}
                placeholder="e.g. JEE Advanced / NEET UG"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Exam Vertical Category *</label>
              <select
                value={newVerticalId}
                onChange={(e) => setNewVerticalId(e.target.value)}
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
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Batch Enrolled</label>
              <input
                type="text"
                value={newBatchName}
                onChange={(e) => setNewBatchName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Year</label>
              <select
                value={newYear}
                onChange={(e) => setNewYear(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white"
              >
                <option value="2025">2025</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">College Placed / Organization</label>
              <input
                type="text"
                value={newCollegePlaced}
                onChange={(e) => setNewCollegePlaced(e.target.value)}
                placeholder="e.g. IIT Bombay / AIIMS Delhi"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Starting CTC Package / Track</label>
              <input
                type="text"
                value={newSalaryPackage}
                onChange={(e) => setNewSalaryPackage(e.target.value)}
                placeholder="e.g. ₹42.0 LPA / Top Placement"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Photo URL</label>
            <input
              type="text"
              value={newPhotoUrl}
              onChange={(e) => setNewPhotoUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Student Testimonial Quote</label>
            <textarea
              rows={2}
              value={newTestimonial}
              onChange={(e) => setNewTestimonial(e.target.value)}
              placeholder="What did the student say about faculty, tests, and study materials?"
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20"
            >
              {isSubmitting ? 'Saving...' : 'Save & Publish Topper'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
