import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Layers,
  Search,
  Filter,
  ArrowUpDown,
  Sparkles,
  ArrowRight,
  Trophy,
  CheckCircle2,
  SlidersHorizontal,
  Building,
  Radio,
  Clock
} from 'lucide-react';
import { CategoryBadge } from '../components/common/Badge';

export function VerticalsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialDept = searchParams.get('department') || 'all';

  const [verticals, setVerticals] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [category, setCategory] = useState(initialCategory);
  const [selectedDept, setSelectedDept] = useState(initialDept);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [vRes, dRes] = await Promise.all([
          api.getVerticals({
            category,
            department: selectedDept,
            search,
            sortBy
          }),
          api.getDepartments()
        ]);
        setVerticals(vRes.verticals || []);
        setDepartments(dRes || []);
      } catch (err) {
        console.error('Failed to load verticals', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [category, selectedDept, search, sortBy]);

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'Engineering', label: 'Engineering' },
    { id: 'Medical', label: 'Medical' },
    { id: 'Commerce', label: 'Commerce' },
    { id: 'Govt_Job', label: 'Government Jobs' },
    { id: 'Research', label: 'Research & NET' },
    { id: 'Professional', label: 'Professional' },
    { id: 'Language', label: 'Language / Boards' },
    { id: 'Foundation', label: 'Foundation (6-10)' }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              All 30 Physics Wallah Exam Verticals
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-extrabold text-xs">
              {verticals.length} Categories
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Complete database of all engineering, medical, commerce, civil services, and foundational exam streams with live pw.live batches.
          </p>
        </div>

        <Link
          to="/pitch-builder"
          className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-md shadow-orange-500/20 flex items-center gap-2 self-start md:self-auto transition-transform transform active:scale-95"
        >
          <Sparkles className="w-4 h-4" />
          <span>Launch Pitch Builder</span>
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by exam name or batch (e.g. Arjuna, Yakeen, Sankalp, CA, CAT)..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 font-medium"
            />
          </div>

          {/* Department Filter */}
          <div>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white font-medium"
            >
              <option value="all">All 8 Departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-800 bg-white font-medium"
            >
              <option value="name">Sort by Name (A-Z)</option>
              <option value="success_rate">Sort by Success Rate</option>
              <option value="fees">Sort by Course Fees</option>
              <option value="demand">Sort by Market Demand</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar pb-1 pt-1">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                category === c.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Verticals 30 Grid */}
      {loading ? (
        <div className="text-center py-16">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-400 font-bold mt-2">Loading exam verticals & live batches...</p>
        </div>
      ) : verticals.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <Layers className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h4 className="text-sm font-bold text-slate-800">No Verticals Matched</h4>
          <p className="text-xs text-slate-400 mt-1">Try modifying your search or filter criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {verticals.map((v) => {
            const primaryExams = Array.isArray(v.primary_exams) ? v.primary_exams : [];
            const liveBatches = Array.isArray(v.live_batches)
              ? v.live_batches
              : typeof v.live_batches === 'string'
              ? JSON.parse(v.live_batches)
              : [];

            return (
              <div
                key={v.id}
                className="group bg-white rounded-3xl border border-slate-200/90 hover:border-blue-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="p-5 space-y-3">
                  {/* Category & Success Rate */}
                  <div className="flex items-center justify-between gap-2">
                    <CategoryBadge category={v.category_type} />
                    <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      {v.success_rate_percentage}% Success
                    </span>
                  </div>

                  {/* Title & Audience */}
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">
                      {v.vertical_name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{v.target_audience}</p>
                  </div>

                  {/* Active pw.live Batches Badge */}
                  {liveBatches.length > 0 && (
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 flex items-center gap-1">
                          <Radio className="w-3 h-3 text-rose-500 animate-pulse" />
                          <span>Live pw.live Batches ({liveBatches.length}):</span>
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {liveBatches.slice(0, 2).map((b, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md bg-blue-50/80 text-[10px] font-bold text-blue-800 border border-blue-100"
                          >
                            {b.name.split('(')[0]}
                          </span>
                        ))}
                        {liveBatches.length > 2 && (
                          <span className="px-1.5 py-0.5 rounded-md bg-slate-200/70 text-[9px] font-bold text-slate-600">
                            +{liveBatches.length - 2} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Toppers count */}
                  <div className="flex items-center gap-1.5 text-xs text-amber-800 font-semibold pt-1">
                    <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>{v.topper_count || 3} Verified Rankers in Proof Deck</span>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Starting Fee</p>
                    <p className="text-sm font-black text-slate-900">
                      ₹{v.base_fee?.toLocaleString('en-IN')}{' '}
                      <span className="text-[10px] font-normal text-slate-400">({v.duration_months} mo)</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/verticals/${v.id}`}
                      className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs transition-colors"
                    >
                      Detail
                    </Link>
                    <Link
                      to={`/pitch-builder?verticalId=${v.id}`}
                      className="px-3 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/20 transition-all flex items-center gap-1"
                    >
                      <span>Pitch</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
