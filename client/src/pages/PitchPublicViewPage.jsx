import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import {
  Trophy,
  CheckCircle2,
  Calendar,
  Sparkles,
  PhoneCall,
  Download,
  GraduationCap,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

export function PitchPublicViewPage() {
  const { id } = useParams();
  const [pitch, setPitch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trialBooked, setTrialBooked] = useState(false);

  useEffect(() => {
    async function loadPitch() {
      try {
        const data = await api.getPitchById(id);
        setPitch(data);
      } catch (err) {
        console.error('Failed to load public pitch', err);
      } finally {
        setLoading(false);
      }
    }
    loadPitch();
  }, [id]);

  const handleBookTrial = () => {
    setTrialBooked(true);
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-slate-400">Loading Academic Pitch Proposal...</p>
        </div>
      </div>
    );
  }

  if (!pitch) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md text-center space-y-3">
          <h2 className="text-lg font-bold text-slate-800">Proposal Link Expired or Not Found</h2>
          <p className="text-xs text-slate-500">Please contact your academic counselor for a refreshed link.</p>
        </div>
      </div>
    );
  }

  const content = pitch.pitch_content || {};

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header Branding */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-400/20 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span>Physics Wallah (PW) Admissions Portal</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black tracking-tight text-white">
            Academic Pathway for {pitch.student_name}
          </h1>
          <p className="text-xs text-slate-400">
            Prepared specially for <strong>{pitch.parent_name} Ji</strong> by Counselor <strong>{pitch.counselor_name}</strong>
          </p>
        </div>

        {/* Pitch Card Details */}
        <div className="bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 lg:p-8 shadow-2xl backdrop-blur-md space-y-6">
          {/* Vertical Details Bar */}
          <div className="p-4 rounded-2xl bg-blue-950/60 border border-blue-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Recommended Course Stream</p>
              <h3 className="text-lg font-extrabold text-white">{pitch.vertical?.vertical_name}</h3>
              <p className="text-xs text-slate-300 mt-0.5">{pitch.vertical?.duration_months} Months Comprehensive Program</p>
            </div>
            <div className="text-right sm:border-l sm:border-blue-800/80 sm:pl-4">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Quoted Investment</p>
              <p className="text-xl font-black text-emerald-400">₹{pitch.fee_quoted?.toLocaleString('en-IN')}</p>
              <p className="text-[10px] text-blue-300 font-semibold">{pitch.emi_selected}</p>
            </div>
          </div>

          {/* Structured Script Sections */}
          <div className="space-y-4 text-xs text-slate-300">
            {/* Opening */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-700/60 space-y-1">
              <h5 className="font-bold text-blue-400 uppercase tracking-wider text-[11px]">Welcome Note</h5>
              <p className="leading-relaxed">{content.opening}</p>
            </div>

            {/* Exam Roadmap */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-700/60 space-y-1">
              <h5 className="font-bold text-blue-400 uppercase tracking-wider text-[11px]">Target Examinations</h5>
              <p className="leading-relaxed">{content.exam_overview}</p>
            </div>

            {/* Toppers Proof */}
            <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-800/50 space-y-1 text-amber-200">
              <h5 className="font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5 text-amber-400">
                <Trophy className="w-4 h-4" />
                Previous Year Batch Rankers
              </h5>
              <p className="whitespace-pre-line leading-relaxed">{content.topper_story}</p>
            </div>

            {/* Career Outcomes */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-700/60 space-y-1">
              <h5 className="font-bold text-blue-400 uppercase tracking-wider text-[11px]">Career & Placement Avenues</h5>
              <p className="whitespace-pre-line leading-relaxed">{content.career_outcome}</p>
            </div>

            {/* Why PW */}
            <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/50 space-y-1 text-purple-200">
              <h5 className="font-bold uppercase tracking-wider text-[11px] text-purple-400">Why Physics Wallah</h5>
              <p className="whitespace-pre-line leading-relaxed">{content.competition_edge}</p>
            </div>
          </div>

          {/* Book Trial Class CTA */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-orange-600 to-amber-600 text-white text-center space-y-3 shadow-lg">
            {trialBooked ? (
              <div className="space-y-1 py-2">
                <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-300" />
                <h4 className="font-extrabold text-base">Free Trial Class Confirmed!</h4>
                <p className="text-xs text-orange-100">
                  Counselor {pitch.counselor_name} will contact you with the live classroom login credentials.
                </p>
              </div>
            ) : (
              <>
                <h4 className="font-extrabold text-lg">Claim 1 Free 1-on-1 Academic Trial Class</h4>
                <p className="text-xs text-orange-100 max-w-md mx-auto">
                  Experience Kota master faculty pedagogy, classroom doubt resolution, and study modules with zero commitment.
                </p>
                <button
                  onClick={handleBookTrial}
                  className="px-8 py-3 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-black text-xs shadow-xl transition-transform transform active:scale-95"
                >
                  Schedule Free Trial Class Now
                </button>
              </>
            )}
          </div>
        </div>

        <div className="text-center text-[11px] text-slate-500">
          <p>© 2026 Physics Wallah (PW) Institute. Verified Counselor Proposal.</p>
        </div>
      </div>
    </div>
  );
}
