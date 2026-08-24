import React from 'react';
import { Sparkles, User, BookOpen, Target, Award, Globe, Clock, Layers, Zap } from 'lucide-react';

const PRESET_PROFILES = [
  {
    name: 'Class 11 CBSE (PCM) - Target JEE 2027 (Strong Math, Weak Chem)',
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
    careerGoal: 'Top IIT (Computer Science / Electrical)',
    preparationLevel: 'Intermediate',
    preferredLanguage: 'Hinglish',
    timeline: '2 Years'
  },
  {
    name: 'Class 12 (PCB) Dropper - Target NEET 2026 (Strong Bio, Weak Physics)',
    studentName: 'Ananya Verma',
    parentName: 'Sunita Verma',
    phone: '+91 98111 22334',
    currentClass: '12 Dropper',
    board: 'CBSE',
    stream: 'PCB',
    previousPrep: 'Class 12 CBSE (88%) + 1-Year Self-Study NEET (540 Marks)',
    strongSubjects: ['Biology', 'Botany', 'Zoology'],
    weakSubjects: ['Physics Mechanics', 'Physical Chemistry'],
    targetExam: 'NEET UG 2026',
    careerGoal: 'Government Medical College (MBBS / AIIMS)',
    preparationLevel: 'Dropper / Repeater',
    preferredLanguage: 'Hinglish',
    timeline: '1 Year'
  },
  {
    name: 'Class 10 CBSE - Target Early JEE/NEET Foundation & Olympiad',
    studentName: 'Rohan Gupta',
    parentName: 'Vikram Gupta',
    phone: '+91 98222 33445',
    currentClass: '10',
    board: 'CBSE',
    stream: 'PCM',
    previousPrep: 'Class 9 NCERT 95% + School Olympiads',
    strongSubjects: ['Mathematics', 'Science'],
    weakSubjects: ['Complex Word Problems'],
    targetExam: 'NTSE, NSEJS & Early JEE Foundation',
    careerGoal: 'Engineering IIT Foundation',
    preparationLevel: 'Intermediate',
    preferredLanguage: 'Hinglish',
    timeline: '1 Year'
  },
  {
    name: 'Graduation Final Year - Target UPSC CSE & State PSC',
    studentName: 'Pooja Singh',
    parentName: 'Mahendra Singh',
    phone: '+91 98333 44556',
    currentClass: 'Graduate Final Year',
    board: 'State University',
    stream: 'Arts/Humanities',
    previousPrep: 'Graduation Degree + Self-study Static GK & NCERTs',
    strongSubjects: ['Polity', 'History', 'Current Affairs'],
    weakSubjects: ['CSAT Aptitude', 'Economy'],
    targetExam: 'UPSC CSE 2027',
    careerGoal: 'IAS / IPS Officer',
    preparationLevel: 'Beginner',
    preferredLanguage: 'Hindi',
    timeline: '2 Years'
  },
  {
    name: 'Class 11 Commerce - Target CA Foundation + CBSE 12th Board',
    studentName: 'Kunal Singhania',
    parentName: 'Alok Singhania',
    phone: '+91 98444 55667',
    currentClass: '11',
    board: 'CBSE',
    stream: 'Commerce',
    previousPrep: 'Class 10 CBSE 89% + Basic Accounting Intro',
    strongSubjects: ['Accountancy', 'Business Studies'],
    weakSubjects: ['Business Mathematics', 'Logical Reasoning'],
    targetExam: 'CA Foundation & Class 12 Boards',
    careerGoal: 'Chartered Accountant (ICAI)',
    preparationLevel: 'Intermediate',
    preferredLanguage: 'Hinglish',
    timeline: '2 Years'
  }
];

export default function StudentProfileForm({ profile, onChange, onSubmit, loading, onPresetSelect }) {
  const handleSubjectToggle = (type, subject) => {
    const list = profile[type] || [];
    const updated = list.includes(subject)
      ? list.filter(s => s !== subject)
      : [...list, subject];
    onChange({ ...profile, [type]: updated });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-700 via-indigo-800 to-slate-900 text-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-white/10 backdrop-blur rounded-xl">
              <Sparkles className="w-6 h-6 text-yellow-300" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Student Requirements & Academic Intake</h2>
              <p className="text-indigo-200 text-xs mt-0.5">Enter student background to compute 7-dimension vertical fitment</p>
            </div>
          </div>

          {/* Quick Preset Selector */}
          <div className="flex items-center space-x-2">
            <Zap className="w-4 h-4 text-yellow-300" />
            <select
              className="text-xs bg-white/15 border border-white/20 text-white rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-yellow-400 cursor-pointer"
              onChange={(e) => {
                const preset = PRESET_PROFILES[parseInt(e.target.value, 10)];
                if (preset) onPresetSelect(preset);
              }}
              defaultValue=""
            >
              <option value="" disabled className="text-slate-800">⚡ 1-Click Test Personas...</option>
              {PRESET_PROFILES.map((p, idx) => (
                <option key={idx} value={idx} className="text-slate-800">
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <form onSubmit={onSubmit} className="p-6 space-y-6">
        {/* Section 1: Basic Info */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" /> Basic Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Student Full Name</label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="e.g. Aarav Sharma"
                value={profile.studentName || ''}
                onChange={(e) => onChange({ ...profile, studentName: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Parent's Name</label>
              <input
                type="text"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="e.g. Ramesh Sharma"
                value={profile.parentName || ''}
                onChange={(e) => onChange({ ...profile, parentName: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Phone / WhatsApp</label>
              <input
                type="text"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="e.g. +91 98765 43210"
                value={profile.phone || ''}
                onChange={(e) => onChange({ ...profile, phone: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Academic Profile & Previous Prep */}
        <div className="pt-2 border-t border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" /> Academic Background & Previous Study
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Current Class / Status</label>
              <select
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                value={profile.currentClass || '11'}
                onChange={(e) => onChange({ ...profile, currentClass: e.target.value })}
              >
                <option value="6">Class 6 (Pre-Foundation)</option>
                <option value="7">Class 7 (Pre-Foundation)</option>
                <option value="8">Class 8 (Pre-Foundation)</option>
                <option value="9">Class 9 (Foundation)</option>
                <option value="10">Class 10 (Foundation)</option>
                <option value="11">Class 11 (2-Year Target)</option>
                <option value="12">Class 12 (1-Year Target)</option>
                <option value="12 Dropper">Class 12 Pass / Dropper</option>
                <option value="Graduate 1st/2nd Year">College Undergrad (1st/2nd Year)</option>
                <option value="Graduate Final Year">Graduate Final Year / Passout</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Board / University</label>
              <select
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                value={profile.board || 'CBSE'}
                onChange={(e) => onChange({ ...profile, board: e.target.value })}
              >
                <option value="CBSE">CBSE (National)</option>
                <option value="ICSE/ISC">ICSE / ISC</option>
                <option value="State Board">State Board (UP / MP / Rajasthan)</option>
                <option value="Bihar Board">Bihar Board (BSEB)</option>
                <option value="Maharashtra Board">Maharashtra State Board (HSC)</option>
                <option value="State University">State / Central University</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Academic Stream</label>
              <select
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                value={profile.stream || 'PCM'}
                onChange={(e) => onChange({ ...profile, stream: e.target.value })}
              >
                <option value="PCM">PCM (Physics, Chemistry, Maths)</option>
                <option value="PCB">PCB (Physics, Chemistry, Biology)</option>
                <option value="PCMB">PCMB (Both Math & Bio)</option>
                <option value="Commerce">Commerce with / without Maths</option>
                <option value="Arts/Humanities">Arts & Humanities</option>
                <option value="Engineering Degree">Engineering (B.Tech / B.E)</option>
                <option value="General Science Degree">B.Sc / General Science</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Current Prep Level</label>
              <select
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                value={profile.preparationLevel || 'Intermediate'}
                onChange={(e) => onChange({ ...profile, preparationLevel: e.target.value })}
              >
                <option value="Beginner">Beginner (Only School Textbooks)</option>
                <option value="Intermediate">Intermediate (NCERT + Basic Coaching)</option>
                <option value="Advanced">Advanced (High-level Problem Solving)</option>
                <option value="Dropper / Repeater">Dropper / Full-time Revision</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-semibold text-slate-700 mb-1">What has the student already studied? (Previous Syllabus & Books)</label>
            <input
              type="text"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              placeholder="e.g. Class 10 CBSE NCERT 90%+ with basic RD Sharma and Foundation module"
              value={profile.previousPrep || ''}
              onChange={(e) => onChange({ ...profile, previousPrep: e.target.value })}
            />
          </div>
        </div>

        {/* Section 3: Subject Strengths & Weaknesses */}
        <div className="pt-2 border-t border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" /> Subject Strengths & Gaps
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-emerald-700 mb-2">
                ✓ Strong Subjects (Click to toggle)
              </label>
              <div className="flex flex-wrap gap-2">
                {['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Botany', 'Zoology', 'Accountancy', 'Economics', 'Polity', 'History', 'Aptitude & Reasoning', 'English'].map(subj => {
                  const isSelected = (profile.strongSubjects || []).includes(subj);
                  return (
                    <button
                      type="button"
                      key={subj}
                      onClick={() => handleSubjectToggle('strongSubjects', subj)}
                      className={`px-3 py-1 text-xs rounded-full border transition-all ${
                        isSelected
                          ? 'bg-emerald-600 text-white border-emerald-600 font-semibold shadow-sm'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '} {subj}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-rose-700 mb-2">
                ⚠ Weak Subjects / Gaps (Click to toggle)
              </label>
              <div className="flex flex-wrap gap-2">
                {['Chemistry', 'Physics Numericals', 'Organic Chemistry', 'Calculus', 'Complex Math', 'Zoology', 'Business Law', 'CSAT Aptitude', 'General Knowledge', 'English Grammar'].map(subj => {
                  const isSelected = (profile.weakSubjects || []).includes(subj);
                  return (
                    <button
                      type="button"
                      key={subj}
                      onClick={() => handleSubjectToggle('weakSubjects', subj)}
                      className={`px-3 py-1 text-xs rounded-full border transition-all ${
                        isSelected
                          ? 'bg-rose-600 text-white border-rose-600 font-semibold shadow-sm'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {isSelected ? '⚠ ' : '+ '} {subj}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Target Goals & Preferences */}
        <div className="pt-2 border-t border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5" /> Target Exams & Career Goals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Target Exam(s)</label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. JEE Main + Advanced / NEET"
                value={profile.targetExam || ''}
                onChange={(e) => onChange({ ...profile, targetExam: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Career Goal / Dream College</label>
              <input
                type="text"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. Top IIT / AIIMS / IAS"
                value={profile.careerGoal || ''}
                onChange={(e) => onChange({ ...profile, careerGoal: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Teaching Language</label>
              <select
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                value={profile.preferredLanguage || 'Hinglish'}
                onChange={(e) => onChange({ ...profile, preferredLanguage: e.target.value })}
              >
                <option value="Hinglish">Hinglish (Hindi + English Mix - Recommended)</option>
                <option value="English">Pure English</option>
                <option value="Hindi">Pure Hindi (Shuddh Hindi)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Preparation Timeline</label>
              <select
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                value={profile.timeline || '1 Year'}
                onChange={(e) => onChange({ ...profile, timeline: e.target.value })}
              >
                <option value="6 Months">Crash Course / 6 Months</option>
                <option value="1 Year">1 Year (Target 2026)</option>
                <option value="2 Years">2 Years Integrated (Target 2027)</option>
                <option value="3+ Years">Long-term Foundation (3+ Years)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Submit Action */}
        <div className="pt-4 border-t border-slate-200 flex justify-end items-center gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all hover:scale-[1.02] disabled:opacity-50 cursor-pointer text-sm"
          >
            <Sparkles className="w-5 h-5 text-yellow-300" />
            <span>{loading ? 'Analyzing 7-Dimension Fitment...' : '⚡ Analyze Student & Find Best Vertical'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
