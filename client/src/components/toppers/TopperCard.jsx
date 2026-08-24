import React, { useState } from 'react';
import { Trophy, Play, Quote, Building, Sparkles, Share2 } from 'lucide-react';
import { VideoModal } from './VideoModal';

export function TopperCard({ topper }) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <div className="group relative bg-white rounded-2xl border border-slate-200/80 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
        {/* Top ribbon if featured */}
        {topper.is_featured === 1 && (
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-orange-500/20">
              <Sparkles className="w-3 h-3" />
              All India Topper
            </span>
          </div>
        )}

        {/* Card Header & Photo */}
        <div className="relative h-44 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 overflow-hidden">
          <img
            src={topper.photo_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'}
            alt={topper.student_name}
            className="w-full h-full object-cover object-center opacity-85 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />

          {/* Video Play Button Overlay */}
          <button
            onClick={() => setIsVideoOpen(true)}
            className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 hover:bg-white text-slate-900 font-bold text-xs shadow-lg backdrop-blur-md transition-transform transform active:scale-95 group-hover:bg-orange-500 group-hover:text-white"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Story & Video</span>
          </button>

          {/* Rank Badge */}
          <div className="absolute bottom-3 left-3">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-blue-600/90 backdrop-blur-md text-white font-extrabold text-xs shadow-md">
              <Trophy className="w-3.5 h-3.5 text-amber-300" />
              <span>{topper.rank}</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-extrabold text-base text-slate-900 tracking-tight leading-tight group-hover:text-blue-600 transition-colors">
                {topper.student_name}
              </h4>
              <span className="text-[10px] font-bold text-slate-400 shrink-0">{topper.year}</span>
            </div>
            <p className="text-xs font-semibold text-blue-700 mt-0.5">{topper.exam_name}</p>
            <p className="text-[11px] text-slate-500">{topper.batch_name}</p>
          </div>

          {/* Testimonial Quote */}
          {topper.testimonial && (
            <div className="relative p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-slate-600 text-xs italic leading-relaxed">
              <Quote className="w-3 h-3 text-slate-300 absolute -top-1.5 -left-1" />
              <p className="line-clamp-2">"{topper.testimonial}"</p>
            </div>
          )}

          {/* Placement info */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1 text-slate-500 truncate mr-2">
              <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{topper.college_placed || 'Top University'}</span>
            </div>
            {topper.salary_package && (
              <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md text-[10px] shrink-0">
                {topper.salary_package}
              </span>
            )}
          </div>
        </div>
      </div>

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        topper={topper}
      />
    </>
  );
}
