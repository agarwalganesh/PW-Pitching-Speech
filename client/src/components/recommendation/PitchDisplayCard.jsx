import React, { useState } from 'react';
import { Award, Copy, Check, Share2, Sparkles, Globe, Download, BookmarkPlus } from 'lucide-react';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';

const SECTION_LABELS = {
  part_1_opening: '1. Warm & Natural Opening',
  part_2_requirement_understanding: '2. Requirement & Goal Understanding',
  part_3_current_preparation: '3. Current Preparation & Strengths',
  part_4_gaps_identified: '4. Critical Preparation Gaps to Bridge',
  part_5_recommended_vertical: '5. Flagship Vertical Recommendation',
  part_6_why_it_fits: '6. Why This Specific Vertical Fits',
  part_7_verified_proof: '7. Verified Historical Results & Proof',
  part_8_exam_coverage: '8. Complete Exam & Board Coverage',
  part_9_key_differentiators: '9. Genuine Differentiators (Small Batches & 1-on-1)',
  part_10_objection_handling_preview: '10. Proactive Objection Pre-emption',
  part_11_closing_action: '11. High-Converting Natural Closing Action'
};

export default function PitchDisplayCard({ pitchData, studentProfile, vertical, onLanguageChange, selectedLanguage = 'Hinglish' }) {
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const { showToast } = useToast();

  if (!pitchData) return null;

  const sections = pitchData.sections || {};
  const fullText = pitchData.formattedText || Object.values(sections).join('\n\n');

  const handleCopyFull = () => {
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    showToast('Pitch script copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(fullText);
    const phone = (studentProfile?.phone || '').replace(/[^0-9]/g, '');
    const url = phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
    window.open(url, '_blank');
  };

  const handleSavePitch = async () => {
    try {
      setSaving(true);
      await api.savePitchToHistory({
        studentName: studentProfile?.studentName || 'Student',
        verticalId: vertical?.id,
        verticalName: vertical?.vertical_name,
        pitchText: fullText,
        language: selectedLanguage,
        fitScore: vertical?.overall_fit_score || 92
      });
      showToast('Pitch saved to history!', 'success');
    } catch (e) {
      showToast('Failed to save pitch history', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-700 via-teal-800 to-slate-900 text-white p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-white/10 backdrop-blur rounded-xl">
            <Sparkles className="w-6 h-6 text-yellow-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-200 bg-emerald-900/40 px-2 py-0.5 rounded-full border border-emerald-400/30">
                11-Part Human Counsellor Script
              </span>
              <span className="text-[11px] text-slate-300">
                Tone: Empathetic, Authoritative & Non-Aggressive
              </span>
            </div>
            <h3 className="text-xl font-black mt-1">
              Personalized Admissions Pitch for {studentProfile?.studentName || 'Student'}
            </h3>
          </div>
        </div>

        {/* Controls: Language & Actions */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Language Switcher */}
          <div className="flex items-center bg-white/10 rounded-xl p-1 border border-white/20">
            {['Hinglish', 'English', 'Hindi'].map(lang => (
              <button
                key={lang}
                onClick={() => onLanguageChange(lang)}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  selectedLanguage.toLowerCase() === lang.toLowerCase()
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <button
            onClick={handleCopyFull}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer ${
              copied
                ? 'bg-emerald-500 text-white'
                : 'bg-white text-slate-900 hover:bg-slate-100'
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Full Script!' : 'Copy Script'}</span>
          </button>

          <button
            onClick={handleWhatsAppShare}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>WhatsApp</span>
          </button>

          <button
            onClick={handleSavePitch}
            disabled={saving}
            className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
          >
            <BookmarkPlus className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* 11 Structured Script Parts */}
      <div className="p-6 space-y-4">
        {Object.entries(sections).map(([key, text], idx) => (
          <div
            key={key}
            className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/50 hover:bg-white hover:border-indigo-300 transition-all space-y-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-indigo-900 uppercase tracking-wider">
                {SECTION_LABELS[key] || `Part ${idx + 1}`}
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(text);
                  showToast(`Copied ${SECTION_LABELS[key] || `Part ${idx + 1}`}`, 'info');
                }}
                className="text-[11px] text-slate-400 hover:text-indigo-600 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Copy className="w-3 h-3" />
                <span>Copy Section</span>
              </button>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium whitespace-pre-line">
              {text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
