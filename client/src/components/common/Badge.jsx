import React from 'react';

export function CategoryBadge({ category }) {
  const styles = {
    Engineering: 'bg-blue-50 text-blue-700 border-blue-200',
    Medical: 'bg-rose-50 text-rose-700 border-rose-200',
    Commerce: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Govt_Job: 'bg-purple-50 text-purple-700 border-purple-200',
    Research: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    Foundation: 'bg-amber-50 text-amber-700 border-amber-200',
    Language: 'bg-teal-50 text-teal-700 border-teal-200',
    Professional: 'bg-orange-50 text-orange-700 border-orange-200'
  };

  const label = category ? category.replace('_', ' ') : 'General';
  const colorClass = styles[category] || 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colorClass}`}>
      {label}
    </span>
  );
}

export function StatusBadge({ status }) {
  const styles = {
    // Leads
    New: 'bg-blue-50 text-blue-700 border-blue-200',
    Contacted: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    Interested: 'bg-amber-50 text-amber-700 border-amber-200',
    Enrolled: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Lost: 'bg-rose-50 text-rose-700 border-rose-200',
    
    // Pitches
    Draft: 'bg-slate-100 text-slate-700 border-slate-200',
    Presented: 'bg-blue-50 text-blue-700 border-blue-200',
    Sent_WhatsApp: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Converted: 'bg-purple-50 text-purple-700 border-purple-200',
    Follow_Up_Scheduled: 'bg-amber-50 text-amber-700 border-amber-200',
    Declined: 'bg-rose-50 text-rose-700 border-rose-200'
  };

  const label = status ? status.replace('_', ' ') : 'Pending';
  const colorClass = styles[status] || 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colorClass}`}>
      {label}
    </span>
  );
}
