import React from 'react';
import { Modal } from '../common/Modal';
import { Play, Award, CheckCircle2 } from 'lucide-react';

export function VideoModal({ isOpen, onClose, topper }) {
  if (!topper) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`${topper.student_name} - Journey to ${topper.rank}`} maxWidth="max-w-3xl">
      <div className="space-y-4">
        {/* Video Player Mock with rich video background */}
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 flex items-center justify-center shadow-inner group">
          <img
            src={topper.photo_url}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-40 blur-sm scale-105"
          />
          <div className="relative z-10 flex flex-col items-center text-center p-6 max-w-lg">
            <div className="w-16 h-16 rounded-full bg-orange-500/90 text-white flex items-center justify-center shadow-lg shadow-orange-500/50 mb-3 animate-pulse">
              <Play className="w-8 h-8 ml-1 fill-white" />
            </div>
            <span className="px-3 py-1 rounded-full bg-blue-600/80 text-white font-bold text-xs backdrop-blur-md mb-2">
              {topper.rank} • {topper.exam_name}
            </span>
            <p className="text-white text-sm font-medium italic drop-shadow-md">
              "{topper.testimonial}"
            </p>
          </div>
        </div>

        {/* Details & Placement */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-[11px] font-bold text-slate-400 uppercase">Batch Enrolled</p>
            <p className="text-sm font-bold text-slate-800 mt-0.5">{topper.batch_name}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-[11px] font-bold text-slate-400 uppercase">Selection / College</p>
            <p className="text-sm font-bold text-slate-800 mt-0.5">{topper.college_placed || 'Top Tier Seat'}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-[11px] font-bold text-slate-400 uppercase">Starting CTC / Track</p>
            <p className="text-sm font-bold text-emerald-700 mt-0.5">{topper.salary_package || 'Top Merit Honors'}</p>
          </div>
        </div>

        {/* Share CTA */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Verified Institute Topper Record</span>
          </div>
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert('Topper story link copied to clipboard!');
            }}
            className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold transition-colors"
          >
            Share Topper Story Link
          </button>
        </div>
      </div>
    </Modal>
  );
}
