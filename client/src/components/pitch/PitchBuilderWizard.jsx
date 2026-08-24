import React, { useState, useEffect, useRef } from 'react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import {
  Wand2,
  CheckCircle2,
  Calendar,
  Share2,
  FileDown,
  ChevronRight,
  ChevronLeft,
  DollarSign,
  User,
  Phone,
  Mail,
  GraduationCap,
  Sparkles,
  Trophy,
  Copy,
  ExternalLink,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Palette,
  QrCode,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export function PitchBuilderWizard({ preselectedVerticalId, preselectedLead, onPitchCreated }) {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);
  const [verticals, setVerticals] = useState([]);
  const [selectedVertical, setSelectedVertical] = useState(null);
  const [loading, setLoading] = useState(false);

  // Form State
  const [studentName, setStudentName] = useState(preselectedLead?.student_name || '');
  const [parentName, setParentName] = useState(preselectedLead?.parent_name || '');
  const [contact, setContact] = useState(preselectedLead?.phone || '');
  const [email, setEmail] = useState(preselectedLead?.email || '');
  const [currentGrade, setCurrentGrade] = useState(preselectedLead?.current_grade || 'Class 11 / Aspirant');
  const [language, setLanguage] = useState('hinglish'); // 'hinglish' | 'english' | 'hindi'
  const [scholarshipPercent, setScholarshipPercent] = useState(10);
  const [customNotes, setCustomNotes] = useState('');
  const [followUpDate, setFollowUpDate] = useState(
    new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0]
  );
  const [deckTheme, setDeckTheme] = useState('blue'); // 'blue' | 'emerald' | 'purple' | 'dark'

  // Audio Speech Synthesis / Pitch Coach State
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [practiceTimer, setPracticeTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef(null);

  // Pitch Sections editable state
  const [pitchSections, setPitchSections] = useState({
    opening: '',
    exam_overview: '',
    topper_story: '',
    success_rate: '',
    career_outcome: '',
    fees: '',
    competition_edge: '',
    closing: ''
  });

  const [createdPitch, setCreatedPitch] = useState(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  // Timer logic for Practice Rehearsal
  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setPracticeTimer(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isTimerRunning]);

  // Load all 30 Verticals on mount
  useEffect(() => {
    async function loadVerticals() {
      try {
        const res = await api.getVerticals();
        setVerticals(res.verticals || []);
        if (preselectedVerticalId) {
          const found = res.verticals.find(v => v.id === preselectedVerticalId);
          if (found) {
            handleSelectVertical(found);
          }
        }
      } catch (err) {
        console.error('Failed to load verticals', err);
      }
    }
    loadVerticals();
  }, [preselectedVerticalId]);

  // Select vertical and auto-fetch Section 9 preview
  const handleSelectVertical = async (vertical) => {
    setSelectedVertical(vertical);
    try {
      setLoading(true);
      const preview = await api.getPitchPreview(vertical.id, {
        studentName: studentName || 'Student',
        parentName: parentName || 'Parent',
        scholarshipPercent,
        language,
        counselorName: user?.name || 'Senior Academic Counselor'
      });
      setPitchSections(preview.sections);
    } catch (err) {
      console.error('Failed to fetch pitch preview', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLanguageChange = async (newLang) => {
    setLanguage(newLang);
    if (selectedVertical) {
      try {
        setLoading(true);
        const preview = await api.getPitchPreview(selectedVertical.id, {
          studentName: studentName || 'Student',
          parentName: parentName || 'Parent',
          scholarshipPercent,
          language: newLang,
          counselorName: user?.name || 'Senior Academic Counselor'
        });
        setPitchSections(preview.sections);
      } catch (err) {
        console.error('Failed to update language', err);
      } finally {
        setLoading(false);
      }
    }
  };

  // Text-To-Speech (SpeechSynthesis API) Pitch Coach
  const handlePlayVoiceCoach = () => {
    if (!('speechSynthesis' in window)) {
      showToast('Speech Synthesis is not supported in this browser.', 'error');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
      return;
    }

    const fullScriptText = [
      pitchSections.opening,
      pitchSections.exam_overview,
      pitchSections.topper_story,
      pitchSections.success_rate,
      pitchSections.career_outcome,
      pitchSections.fees,
      pitchSections.competition_edge,
      pitchSections.closing
    ].join('. ');

    const utterance = new SpeechSynthesisUtterance(fullScriptText);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.lang = language === 'hindi' ? 'hi-IN' : 'en-IN';

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
    setIsPaused(false);
  };

  const calculateDiscountedFee = () => {
    if (!selectedVertical) return 0;
    const base = selectedVertical.base_fee || 35000;
    const mult = (100 - scholarshipPercent) / 100;
    return Math.round(base * mult);
  };

  const handleSavePitch = async () => {
    if (!studentName || !parentName || !contact) {
      showToast('Please enter student name, parent name, and contact number', 'error');
      setStep(3);
      return;
    }

    try {
      setLoading(true);
      const finalFee = calculateDiscountedFee();
      const payload = {
        vertical_id: selectedVertical.id,
        lead_id: preselectedLead?.id || null,
        student_name: studentName,
        parent_name: parentName,
        contact,
        email,
        current_grade: currentGrade,
        language,
        pitch_content: pitchSections,
        custom_notes: customNotes,
        fee_quoted: finalFee,
        scholarship_percentage: scholarshipPercent,
        emi_selected: `${selectedVertical.emi_months || 6} Months @ ₹${Math.round(finalFee / (selectedVertical.emi_months || 6))}/mo`,
        status: 'Presented',
        follow_up_date: followUpDate ? new Date(followUpDate).toISOString() : null
      };

      const res = await api.createPitch(payload);
      setCreatedPitch(res.pitch);
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      showToast('Pitch generated and published successfully!', 'success');
      setStep(4);
      if (onPitchCreated) onPitchCreated(res.pitch);
    } catch (err) {
      showToast(err.message || 'Failed to save pitch', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleExportPdf = async () => {
    const element = document.getElementById('pitch-pdf-render');
    if (!element) return;

    try {
      setIsExportingPdf(true);
      const canvas = await html2canvas(element, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`PW_Pitch_${studentName.replace(/\s+/g, '_')}_${selectedVertical?.vertical_code}.pdf`);
      showToast('Pitch PDF exported with institute watermark', 'success');
    } catch (err) {
      console.error('PDF export failed', err);
      showToast('Failed to export PDF', 'error');
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleShareWhatsApp = async () => {
    if (!createdPitch) return;
    try {
      const res = await api.sharePitch(createdPitch.id, 'whatsapp');
      window.open(res.whatsappUrl, '_blank');
      showToast('WhatsApp share link opened', 'success');
    } catch (err) {
      showToast('Failed to generate WhatsApp share link', 'error');
    }
  };

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden">
      {/* Wizard Header */}
      <div className="border-b border-slate-100 bg-slate-900 text-white px-6 py-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/25 shrink-0">
              <Wand2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-lg tracking-tight">Interactive Pitch Builder</h3>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-600 text-white">
                  Section 9 Framework
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Auto-generates verified scripts, toppers proof, and fee schedules from 30+ streams
              </p>
            </div>
          </div>

          {/* Stepper Indicator */}
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-extrabold">
            {[
              { num: 1, label: 'Vertical' },
              { num: 2, label: 'Script' },
              { num: 3, label: 'Student' },
              { num: 4, label: 'Present' }
            ].map((s) => (
              <button
                key={s.num}
                onClick={() => {
                  if (s.num <= step || (s.num === 2 && selectedVertical)) setStep(s.num);
                }}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-xl transition-all ${
                  step === s.num
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25 ring-2 ring-orange-400/30'
                    : step > s.num
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {step > s.num ? <CheckCircle2 className="w-3.5 h-3.5" /> : <span>{s.num}.</span>}
                <span className="hidden sm:inline">{s.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Step Contents */}
      <div className="p-6">
        {/* STEP 1: SELECT VERTICAL */}
        {step === 1 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="font-black text-lg text-slate-900">Step 1: Choose Exam Vertical Stream</h4>
                <p className="text-xs text-slate-500">Select any of the 30 active exam streams to load syllabus and topper proof</p>
              </div>
              {selectedVertical && (
                <span className="text-xs font-black text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Selected: {selectedVertical.vertical_name}</span>
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[520px] overflow-y-auto custom-scrollbar p-1">
              {verticals.map((v) => {
                const isSelected = selectedVertical?.id === v.id;
                return (
                  <div
                    key={v.id}
                    onClick={() => handleSelectVertical(v)}
                    className={`cursor-pointer p-4 rounded-2xl border transition-all text-left flex flex-col justify-between ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 shadow-lg ring-2 ring-blue-500/25'
                        : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50/90 shadow-2xs'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {v.category_type}
                        </span>
                        <span className="text-xs font-black text-emerald-600">{v.success_rate_percentage}% Success</span>
                      </div>
                      <h5 className="font-extrabold text-sm text-slate-900 leading-tight">{v.vertical_name}</h5>
                      <p className="text-[11px] text-slate-500 line-clamp-2">{v.target_audience}</p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-black text-slate-900">₹{v.base_fee?.toLocaleString('en-IN')}</span>
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                        {v.duration_months} Mo. Course
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button
                disabled={!selectedVertical}
                onClick={() => setStep(2)}
                className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-black text-xs shadow-xl shadow-blue-500/25 flex items-center gap-2 transition-all"
              >
                <span>Continue to Live Script Generator</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: AUTO-LOADED SCRIPT & AUDIO PITCH COACH */}
        {step === 2 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <h4 className="font-black text-base text-slate-900">
                  Step 2: Section 9 Pitch Script & Audio Teleprompter
                </h4>
                <p className="text-xs text-slate-500">
                  Auto-populated for <strong>{selectedVertical?.vertical_name}</strong>. Edit script or practice delivery.
                </p>
              </div>

              {/* Language Switcher & Voice Pitch Coach */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Language Buttons */}
                <div className="flex items-center p-1 rounded-xl bg-slate-200/80 text-xs font-black">
                  <button
                    onClick={() => handleLanguageChange('hinglish')}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      language === 'hinglish' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Hinglish (Standard)
                  </button>
                  <button
                    onClick={() => handleLanguageChange('english')}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      language === 'english' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => handleLanguageChange('hindi')}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      language === 'hindi' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    हिंदी (Pure)
                  </button>
                </div>

                {/* Voice Pitch Assistant */}
                <button
                  type="button"
                  onClick={handlePlayVoiceCoach}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black transition-all ${
                    isSpeaking
                      ? 'bg-rose-600 text-white animate-pulse'
                      : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20'
                  }`}
                >
                  {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{isSpeaking ? 'Stop Audio' : 'Audio Teleprompter'}</span>
                </button>

                {/* Practice Timer */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold font-mono">
                  <Clock className="w-3.5 h-3.5 text-orange-400" />
                  <span>{formatTimer(practiceTimer)}</span>
                  <button
                    type="button"
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                    className="p-1 hover:text-orange-400"
                    title={isTimerRunning ? 'Pause Rehearsal' : 'Start Rehearsal Timer'}
                  >
                    {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsTimerRunning(false);
                      setPracticeTimer(0);
                    }}
                    className="p-1 hover:text-orange-400"
                    title="Reset Timer"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* 8 Script Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 1. Opening */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1.5">
                <label className="text-[11px] font-black text-blue-700 uppercase tracking-wider block">
                  1. [OPENING & GREETING]
                </label>
                <textarea
                  rows={3}
                  value={pitchSections.opening}
                  onChange={(e) => setPitchSections({ ...pitchSections, opening: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-100 leading-relaxed font-medium"
                />
              </div>

              {/* 2. Exam Overview */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1.5">
                <label className="text-[11px] font-black text-blue-700 uppercase tracking-wider block">
                  2. [EXAM OVERVIEW & TARGETS]
                </label>
                <textarea
                  rows={3}
                  value={pitchSections.exam_overview}
                  onChange={(e) => setPitchSections({ ...pitchSections, exam_overview: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-100 leading-relaxed font-medium"
                />
              </div>

              {/* 3. Topper Story */}
              <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 shadow-2xs space-y-1.5">
                <label className="text-[11px] font-black text-amber-900 uppercase tracking-wider block flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-amber-600" />
                  3. [TOPPER STORY - PROOF]
                </label>
                <textarea
                  rows={4}
                  value={pitchSections.topper_story}
                  onChange={(e) => setPitchSections({ ...pitchSections, topper_story: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-amber-200 text-xs text-slate-800 bg-white focus:ring-2 focus:ring-amber-100 leading-relaxed font-medium"
                />
              </div>

              {/* 4. Success Rate */}
              <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 shadow-2xs space-y-1.5">
                <label className="text-[11px] font-black text-emerald-900 uppercase tracking-wider block">
                  4. [SUCCESS RATE]
                </label>
                <textarea
                  rows={4}
                  value={pitchSections.success_rate}
                  onChange={(e) => setPitchSections({ ...pitchSections, success_rate: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-emerald-200 text-xs text-slate-800 bg-white focus:ring-2 focus:ring-emerald-100 leading-relaxed font-medium"
                />
              </div>

              {/* 5. Career Outcome */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1.5">
                <label className="text-[11px] font-black text-blue-700 uppercase tracking-wider block">
                  5. [CAREER OUTCOMES & PACKAGES]
                </label>
                <textarea
                  rows={4}
                  value={pitchSections.career_outcome}
                  onChange={(e) => setPitchSections({ ...pitchSections, career_outcome: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-100 leading-relaxed font-medium"
                />
              </div>

              {/* 6. Fees & EMI */}
              <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 shadow-2xs space-y-1.5">
                <label className="text-[11px] font-black text-blue-900 uppercase tracking-wider block flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-blue-600" />
                  6. [FEES & 0% NO-COST EMI STRUCTURE]
                </label>
                <textarea
                  rows={4}
                  value={pitchSections.fees}
                  onChange={(e) => setPitchSections({ ...pitchSections, fees: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-blue-200 text-xs text-slate-800 bg-white focus:ring-2 focus:ring-blue-100 leading-relaxed font-medium"
                />
              </div>

              {/* 7. Competition Edge */}
              <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-200 shadow-2xs space-y-1.5">
                <label className="text-[11px] font-black text-purple-900 uppercase tracking-wider block">
                  7. [COMPETITION EDGE VS MARKET]
                </label>
                <textarea
                  rows={3}
                  value={pitchSections.competition_edge}
                  onChange={(e) => setPitchSections({ ...pitchSections, competition_edge: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-purple-200 text-xs text-slate-800 bg-white focus:ring-2 focus:ring-purple-100 leading-relaxed font-medium"
                />
              </div>

              {/* 8. Closing */}
              <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200 shadow-2xs space-y-1.5">
                <label className="text-[11px] font-black text-orange-900 uppercase tracking-wider block">
                  8. [CLOSING CALL-TO-ACTION]
                </label>
                <textarea
                  rows={3}
                  value={pitchSections.closing}
                  onChange={(e) => setPitchSections({ ...pitchSections, closing: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-orange-200 text-xs text-slate-800 bg-white focus:ring-2 focus:ring-orange-100 leading-relaxed font-medium"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-7 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs shadow-xl shadow-blue-500/25 flex items-center gap-2"
              >
                <span>Add Student Details & Financials</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: STUDENT DETAILS & FINANCIALS */}
        {step === 3 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div>
              <h4 className="font-black text-lg text-slate-900">Step 3: Student & Financial Configuration</h4>
              <p className="text-xs text-slate-500">Configure personalization details, dynamic scholarship, and follow-up date</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-600" />
                  Student Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-800 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-600" />
                  Parent / Guardian Name *
                </label>
                <input
                  type="text"
                  required
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="e.g. Mahesh Sharma"
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-800 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  WhatsApp / Contact *
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="e.g. +91 98123 45678"
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-800 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-blue-600" />
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. parent@example.com"
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                  Current Class / Stage
                </label>
                <input
                  type="text"
                  value={currentGrade}
                  onChange={(e) => setCurrentGrade(e.target.value)}
                  placeholder="e.g. Class 11 (PCM) / Graduate"
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-blue-600" />
                  Follow-Up Reminder Date
                </label>
                <input
                  type="date"
                  value={followUpDate}
                  onChange={(e) => setFollowUpDate(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium"
                />
              </div>
            </div>

            {/* Scholarship & EMI Interactive Calculator Card */}
            <div className="p-5 rounded-3xl bg-gradient-to-r from-blue-50/90 to-indigo-50/90 border border-blue-200 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-blue-900">
                  Merit Scholarship & Financial Calculator
                </span>
                <p className="text-xs text-slate-600">Base Investment: ₹{selectedVertical?.base_fee?.toLocaleString('en-IN')}</p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <label className="text-xs font-bold text-slate-700 mr-2">Scholarship Tier:</label>
                  {[0, 10, 15, 20, 30].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setScholarshipPercent(pct)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                        scholarshipPercent === pct
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-white text-slate-700 border border-slate-200'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-right bg-white p-4 rounded-2xl border border-blue-200 shadow-sm shrink-0">
                <p className="text-[10px] font-black text-slate-400 uppercase">Quoted Course Investment</p>
                <p className="text-2xl font-black text-blue-700">₹{calculateDiscountedFee().toLocaleString('en-IN')}</p>
                <p className="text-xs font-bold text-emerald-600">
                  {selectedVertical?.emi_months || 6} mo No-Cost EMI @ ₹{Math.round(calculateDiscountedFee() / (selectedVertical?.emi_months || 6)).toLocaleString('en-IN')}/mo
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1">
                Private Counselor Notes
              </label>
              <textarea
                rows={2}
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="e.g. Father requested Sunday call back after discussing scholarship with student."
                className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium"
              />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={handleSavePitch}
                disabled={loading}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs shadow-xl shadow-orange-500/25 flex items-center gap-2 transition-transform transform active:scale-95"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Save Pitch & Launch Presentation Deck</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: PRESENTATION DECK & WATERMARKED PDF EXPORTS */}
        {step === 4 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <h4 className="font-black text-sm">Admissions Proposal Ready</h4>
                  <p className="text-xs text-emerald-700">Official Physics Wallah (PW) Institute Verified Deck</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportPdf}
                  disabled={isExportingPdf}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs shadow-md shadow-blue-500/20 transition-all"
                >
                  <FileDown className="w-4 h-4" />
                  <span>{isExportingPdf ? 'Exporting PDF...' : 'Download PDF Proposal'}</span>
                </button>

                <button
                  onClick={handleShareWhatsApp}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md shadow-emerald-600/20 transition-all"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share on WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Printable Pitch Deck Canvas */}
            <div
              id="pitch-pdf-render"
              className="pdf-watermark bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6 max-w-4xl mx-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-black text-2xl flex items-center justify-center shadow-md">
                    PW
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-slate-900 tracking-tight">
                      PHYSICS WALLAH (PW) ACADEMIC COUNSELING
                    </h2>
                    <p className="text-xs text-blue-600 font-black">Official Admissions & Course Orientation Deck</p>
                  </div>
                </div>
                <div className="text-right text-xs text-slate-500">
                  <p className="font-bold text-slate-800">{new Date().toLocaleDateString('en-IN', { dateStyle: 'long' })}</p>
                  <p className="text-[10px]">Proposal ID: {createdPitch?.id || 'PW-PITCH-DEMO'}</p>
                </div>
              </div>

              {/* Candidate Info Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Student Name</p>
                  <p className="font-black text-slate-900">{studentName}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Parent Name</p>
                  <p className="font-bold text-slate-800">{parentName}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Target Stream</p>
                  <p className="font-extrabold text-blue-700">{selectedVertical?.vertical_name}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Counselor</p>
                  <p className="font-bold text-slate-800">{user?.name || 'Senior Specialist'}</p>
                </div>
              </div>

              {/* Pitch Structured Blocks */}
              <div className="space-y-4">
                {/* 1. Opening */}
                <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
                  <h5 className="text-[11px] font-black text-blue-700 uppercase tracking-wider mb-1">1. Welcome & Orientation</h5>
                  <p className="text-xs text-slate-800 leading-relaxed font-medium">{pitchSections.opening}</p>
                </div>

                {/* 2. Exam Overview */}
                <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
                  <h5 className="text-[11px] font-black text-blue-700 uppercase tracking-wider mb-1">2. Examination Roadmap</h5>
                  <p className="text-xs text-slate-800 leading-relaxed font-medium">{pitchSections.exam_overview}</p>
                </div>

                {/* 3. Toppers & Proof */}
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
                  <h5 className="text-[11px] font-black text-amber-900 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-amber-600" />
                    3. Previous Year Rankers Proof
                  </h5>
                  <p className="text-xs text-slate-800 whitespace-pre-line leading-relaxed font-semibold">
                    {pitchSections.topper_story}
                  </p>
                </div>

                {/* 4. Success Rate & Careers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                    <h5 className="text-[11px] font-black text-emerald-900 uppercase tracking-wider mb-1">4. Selection Guarantee Rate</h5>
                    <p className="text-xs text-slate-800 leading-relaxed font-medium">{pitchSections.success_rate}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
                    <h5 className="text-[11px] font-black text-blue-700 uppercase tracking-wider mb-1">5. Career & CTC Outcomes</h5>
                    <p className="text-xs text-slate-800 whitespace-pre-line leading-relaxed font-medium">{pitchSections.career_outcome}</p>
                  </div>
                </div>

                {/* 5. Fees & EMI */}
                <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h5 className="text-[11px] font-black text-blue-900 uppercase tracking-wider">6. Course Fee & 0% No-Cost EMI</h5>
                    <p className="text-xs text-slate-800 leading-relaxed font-medium">{pitchSections.fees}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white border border-blue-200 text-right shrink-0">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Quoted Investment</p>
                    <p className="text-xl font-black text-blue-700">₹{calculateDiscountedFee().toLocaleString('en-IN')}</p>
                  </div>
                </div>

                {/* 6. Why PW */}
                <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
                  <h5 className="text-[11px] font-black text-purple-800 uppercase tracking-wider mb-1">7. Why PW Over Other Institutes</h5>
                  <p className="text-xs text-slate-800 whitespace-pre-line leading-relaxed font-medium">{pitchSections.competition_edge}</p>
                </div>

                {/* 7. Closing */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200">
                  <h5 className="text-[11px] font-black text-orange-900 uppercase tracking-wider mb-1">8. Next Step: Free 1-on-1 Trial Class</h5>
                  <p className="text-xs text-slate-800 leading-relaxed font-semibold">{pitchSections.closing}</p>
                </div>
              </div>

              {/* Watermark Footer */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                <p>© 2026 Physics Wallah (PW) Institute. Confidential Proposal.</p>
                <p>Helpline: 080-6940-5200 | admissions@pw.institute</p>
              </div>
            </div>

            {/* Create Another CTA */}
            <div className="flex justify-center pt-2">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs"
              >
                Create Another Pitch
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
