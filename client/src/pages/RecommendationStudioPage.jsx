import React, { useState, useEffect } from 'react';
import { Sparkles, Layers, BookOpen, Target, CheckCircle2, Award, History, AlertCircle, RefreshCw, MessageSquareQuote, ShieldCheck, ChevronRight, FileText } from 'lucide-react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';

import StudentProfileForm from '../components/recommendation/StudentProfileForm';
import FitmentScorecard from '../components/recommendation/FitmentScorecard';
import PWRunningBatchesAndToppers from '../components/recommendation/PWRunningBatchesAndToppers';
import VerticalComparisonModal from '../components/recommendation/VerticalComparisonModal';
import PitchDisplayCard from '../components/recommendation/PitchDisplayCard';
import ObjectionHandler from '../components/recommendation/ObjectionHandler';

export default function RecommendationStudioPage() {
  const [activeTab, setActiveTab] = useState('flow_a'); // 'flow_a' | 'flow_b' | 'history'
  const [loading, setLoading] = useState(false);
  const [pitchLoading, setPitchLoading] = useState(false);
  const { showToast } = useToast();

  // Student Profile State
  const [studentProfile, setStudentProfile] = useState({
    studentName: 'Aarav Sharma',
    parentName: 'Ramesh Sharma',
    phone: '+91 98765 43210',
    currentClass: '11',
    board: 'CBSE',
    stream: 'PCM',
    previousPrep: 'Class 10 CBSE NCERT 92% + Basic Foundation',
    strongSubjects: ['Mathematics', 'Physics'],
    weakSubjects: ['Chemistry'],
    targetExam: 'JEE Main & Advanced 2027',
    careerGoal: 'Top IIT (Computer Science)',
    preparationLevel: 'Intermediate',
    preferredLanguage: 'Hinglish',
    timeline: '2 Years'
  });

  // Flow A Results
  const [analysisResult, setAnalysisResult] = useState(null);
  const [selectedVertical, setSelectedVertical] = useState(null);

  // Flow B State
  const [allVerticalsList, setAllVerticalsList] = useState([]);
  const [flowBVerticalId, setFlowBVerticalId] = useState('');
  const [directFitResult, setDirectFitResult] = useState(null);

  // Pitches & Objections
  const [pitchData, setPitchData] = useState(null);
  const [objectionsData, setObjectionsData] = useState([]);
  const [selectedPitchLanguage, setSelectedPitchLanguage] = useState('Hinglish');

  // Comparison Modal
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  // Pitch History
  const [pitchHistoryList, setPitchHistoryList] = useState([]);

  // Fetch initial verticals list
  useEffect(() => {
    loadVerticals();
    loadPitchHistory();
  }, []);

  const loadVerticals = async () => {
    try {
      const res = await api.getVerticals();
      const list = Array.isArray(res) ? res : (res.data || []);
      setAllVerticalsList(list);
      if (list.length > 0 && !flowBVerticalId) {
        setFlowBVerticalId(list[0].id);
      }
    } catch (e) {
      console.error('Failed to load verticals:', e);
    }
  };

  const loadPitchHistory = async () => {
    try {
      const res = await api.getPitchHistory();
      setPitchHistoryList(res.data || []);
    } catch (e) {
      // In-memory fallback
    }
  };

  // Flow A Submit
  const handleAnalyzeStudent = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    try {
      setLoading(true);
      const res = await api.analyzeStudent(studentProfile);
      if (res.success && res.data) {
        setAnalysisResult(res.data);
        const topRec = res.data.primary_recommendation;
        setSelectedVertical(topRec?.vertical || null);

        // Auto-generate initial pitch and objections for the top vertical
        if (topRec?.vertical) {
          triggerPitchAndObjectionGeneration(topRec.vertical, topRec.overall_fit_score, selectedPitchLanguage);
        }
        showToast('7-Dimension student fitment analyzed successfully!', 'success');
      }
    } catch (error) {
      console.error(error);
      showToast(error.message || 'Analysis failed. Please check inputs.', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Flow B Direct Fitment Evaluation
  const handleDirectFitEvaluate = async () => {
    if (!flowBVerticalId) return;
    try {
      setLoading(true);
      const res = await api.evaluateDirectFit(flowBVerticalId, studentProfile);
      if (res.success && res.data) {
        setDirectFitResult(res.data);
        const v = res.data.vertical;
        const fitScore = res.data.fitment.overall_fit_score;
        setSelectedVertical(v);
        triggerPitchAndObjectionGeneration(v, fitScore, selectedPitchLanguage);
        showToast(`Evaluated fitment for ${v.vertical_name}`, 'success');
      }
    } catch (error) {
      showToast(error.message || 'Direct evaluation failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Pitch & Objection Trigger
  const triggerPitchAndObjectionGeneration = async (vertical, fitScore, language) => {
    try {
      setPitchLoading(true);
      const [pitchRes, objRes] = await Promise.all([
        api.generateAiPitch({
          studentProfile,
          verticalId: vertical?.id,
          language
        }),
        api.generateObjections({
          studentProfile,
          verticalId: vertical?.id
        })
      ]);

      if (pitchRes.success) {
        setPitchData(pitchRes.data);
      }
      if (objRes.success && objRes.data?.objections) {
        setObjectionsData(objRes.data.objections);
      }
    } catch (e) {
      console.error('Error generating pitch/objections:', e);
    } finally {
      setPitchLoading(false);
    }
  };

  const handleLanguageChange = (newLang) => {
    setSelectedPitchLanguage(newLang);
    if (selectedVertical) {
      const fitScore = analysisResult?.primary_recommendation?.overall_fit_score || directFitResult?.fitment?.overall_fit_score || 90;
      triggerPitchAndObjectionGeneration(selectedVertical, fitScore, newLang);
    }
  };

  const handleSelectAlternativeVertical = (cand) => {
    const fullVertical = allVerticalsList.find(v => v.id === cand.id);
    if (fullVertical) {
      setSelectedVertical(fullVertical);
      triggerPitchAndObjectionGeneration(fullVertical, cand.fit_score, selectedPitchLanguage);
      showToast(`Switched pitch target to ${fullVertical.vertical_name}`, 'info');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      {/* Top Banner with Demo Data & Academic Year Tag */}
      <div className="bg-slate-900 text-white border-b border-slate-800 py-3 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
              DEMO_SEED DATA
            </span>
            <span className="text-slate-400">Academic Year: <strong className="text-white">2026-2027</strong></span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">Verified Rule-Based Scoring Engine: <strong className="text-emerald-400">Active</strong></span>
          </div>

          <div className="flex items-center space-x-2 text-slate-300">
            <span>LLM Provider:</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
              Built-In Expert Engine (Zero Latency)
            </span>
          </div>
        </div>
      </div>

      {/* Main Studio Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Title & Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
              <Sparkles className="w-7 h-7 text-indigo-600" />
              AI Counsellor Recommendation & Pitching Studio
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Analyze student profile, determine 7-dimension vertical fitment, view fact-based proofs, and generate 11-part human pitches during live calls.
            </p>
          </div>

          {/* Flow Toggle Tabs */}
          <div className="flex items-center bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
            <button
              onClick={() => setActiveTab('flow_a')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'flow_a'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Target className="w-4 h-4" />
              <span>Flow A: Requirements → Best Vertical</span>
            </button>

            <button
              onClick={() => setActiveTab('flow_b')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'flow_b'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Flow B: Direct Vertical Fitment</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('history');
                loadPitchHistory();
              }}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'history'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Pitch History</span>
            </button>
          </div>
        </div>

        {/* FLOW A CONTENT */}
        {activeTab === 'flow_a' && (
          <div className="space-y-6">
            {/* Student Intake Form */}
            <StudentProfileForm
              profile={studentProfile}
              onChange={setStudentProfile}
              onSubmit={handleAnalyzeStudent}
              loading={loading}
              onPresetSelect={(preset) => {
                setStudentProfile(preset);
                showToast(`Loaded test preset: ${preset.name}`, 'info');
              }}
            />

            {/* Results Section */}
            {analysisResult && (
              <div className="space-y-6 animate-fadeIn">
                {/* 1. Fitment Scorecard */}
                <FitmentScorecard
                  recommendation={analysisResult.primary_recommendation}
                  onCompareClick={() => setIsComparisonOpen(true)}
                  onGeneratePitchClick={() => {
                    const el = document.getElementById('pitch-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                />

                {/* 2. Top Candidates Cards Preview */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                        Top Ranked Candidate Verticals
                      </h3>
                      <p className="text-xs text-slate-500">Evaluated across all 30 verticals with hard constraints</p>
                    </div>
                    <button
                      onClick={() => setIsComparisonOpen(true)}
                      className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-xl text-xs transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <Layers className="w-4 h-4" />
                      <span>Open Side-by-Side Matrix</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {analysisResult.comparison_matrix.map((item, idx) => (
                      <div
                        key={item.id}
                        className={`p-4 rounded-xl border transition-all ${
                          idx === 0
                            ? 'border-indigo-500 bg-indigo-50/40 shadow-sm ring-1 ring-indigo-500/20'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            idx === 0 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {idx === 0 ? '🥇 Best Match' : `#${idx + 1} Option`}
                          </span>
                          <span className="text-xs font-black text-slate-900">{item.fit_score}%</span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{item.name}</h4>
                        <p className="text-[11px] text-slate-500 mt-0.5">Primary: {item.primary_exam}</p>
                        <div className="text-xs font-semibold text-emerald-700 mt-2">
                          ₹{item.fee?.toLocaleString('en-IN')} • {item.duration}
                        </div>
                        <button
                          onClick={() => handleSelectAlternativeVertical(item)}
                          className="mt-3 w-full py-1.5 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg text-[11px] font-bold text-slate-700 transition-all flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <span>Use for Pitch</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Official PW Running Batches & Verified Toppers / Career Whereabouts */}
                <PWRunningBatchesAndToppers
                  vertical={selectedVertical}
                  studentProfile={studentProfile}
                  onSelectBatch={(b) => {
                    showToast(`Selected ${b.batch_name} for pitch!`, 'info');
                  }}
                />

                {/* 4. Pitch Script Generator Section */}
                <div id="pitch-section">
                  <PitchDisplayCard
                    pitchData={pitchData}
                    studentProfile={studentProfile}
                    vertical={selectedVertical}
                    onLanguageChange={handleLanguageChange}
                    selectedLanguage={selectedPitchLanguage}
                  />
                </div>

                {/* 5. Live Call Objection Handler Simulator */}
                <ObjectionHandler objections={objectionsData} />
              </div>
            )}
          </div>
        )}

        {/* FLOW B CONTENT: DIRECT VERTICAL FITMENT */}
        {activeTab === 'flow_b' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-indigo-600 text-white rounded-xl">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Flow B: Direct Vertical Fitment Checker</h2>
                  <p className="text-xs text-slate-500">Directly select a vertical and evaluate compatibility against a student's profile</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Select Vertical to Evaluate</label>
                  <select
                    className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
                    value={flowBVerticalId}
                    onChange={(e) => setFlowBVerticalId(e.target.value)}
                  >
                    {allVerticalsList.map(v => (
                      <option key={v.id} value={v.id}>
                        {v.vertical_name} ({v.category_type?.toUpperCase()}) - ₹{v.base_fee?.toLocaleString('en-IN')}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={handleDirectFitEvaluate}
                    disabled={loading}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles className="w-4 h-4 text-yellow-300" />
                    <span>{loading ? 'Evaluating Fitment...' : 'Evaluate Vertical Fitment & Generate Pitch'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Student Profile Quick View */}
            <StudentProfileForm
              profile={studentProfile}
              onChange={setStudentProfile}
              onSubmit={(e) => {
                e.preventDefault();
                handleDirectFitEvaluate();
              }}
              loading={loading}
              onPresetSelect={(preset) => {
                setStudentProfile(preset);
                showToast(`Loaded test preset: ${preset.name}`, 'info');
              }}
            />

            {/* Flow B Evaluation Results */}
            {directFitResult && (
              <div className="space-y-6 animate-fadeIn">
                <FitmentScorecard
                  recommendation={directFitResult.fitment}
                  onCompareClick={() => setIsComparisonOpen(true)}
                  onGeneratePitchClick={() => {
                    const el = document.getElementById('direct-pitch-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                />

                <PWRunningBatchesAndToppers
                  vertical={selectedVertical}
                  studentProfile={studentProfile}
                  onSelectBatch={(b) => {
                    showToast(`Selected ${b.batch_name} for pitch!`, 'info');
                  }}
                />

                <div id="direct-pitch-section">
                  <PitchDisplayCard
                    pitchData={pitchData}
                    studentProfile={studentProfile}
                    vertical={selectedVertical}
                    onLanguageChange={handleLanguageChange}
                    selectedLanguage={selectedPitchLanguage}
                  />
                </div>

                <ObjectionHandler objections={objectionsData} />
              </div>
            )}
          </div>
        )}

        {/* PITCH HISTORY CONTENT */}
        {activeTab === 'history' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-slate-900 text-white rounded-xl">
                  <History className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Saved Pitch History</h3>
                  <p className="text-xs text-slate-500">Previously generated pitches for student counselling calls</p>
                </div>
              </div>
              <button
                onClick={loadPitchHistory}
                className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            {pitchHistoryList.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <FileText className="w-12 h-12 mx-auto mb-2 opacity-30" />
                <p className="text-sm font-semibold">No saved pitches yet</p>
                <p className="text-xs text-slate-400 mt-0.5">Analyze a student in Flow A or Flow B and click "Save Pitch"</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {pitchHistoryList.map(p => (
                  <div key={p.id} className="py-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900">{p.student_name}</span>
                        <span className="text-xs text-indigo-700 font-semibold">• {p.vertical_name}</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          {p.fit_score}% Fit
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        {new Date(p.created_at).toLocaleDateString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2 italic font-mono bg-slate-50 p-2.5 rounded-lg">
                      {p.pitch_text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Side-by-Side Comparison Modal */}
      <VerticalComparisonModal
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        candidates={analysisResult?.comparison_matrix || []}
        winner={analysisResult?.primary_recommendation?.vertical}
        onSelectVertical={handleSelectAlternativeVertical}
      />
    </div>
  );
}
