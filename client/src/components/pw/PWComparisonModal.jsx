import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { api } from '../../services/api';
import {
  Scale,
  CheckCircle2,
  XCircle,
  Copy,
  Sparkles,
  TrendingUp,
  DollarSign,
  Users,
  Award,
  Shield,
  MessageSquareQuote
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export function PWComparisonModal({ isOpen, onClose, pwBatch, verticalId }) {
  const { showToast } = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTemplateTab, setActiveTemplateTab] = useState('template_1');

  useEffect(() => {
    if (isOpen && (pwBatch || verticalId)) {
      async function loadComparison() {
        setLoading(true);
        try {
          const vId = verticalId || pwBatch?.vertical_id || 'vert-iitjee';
          const res = await api.getPWComparison(vId);
          setData(res);
        } catch (err) {
          console.error('Failed to load PW comparison', err);
        } finally {
          setLoading(false);
        }
      }
      loadComparison();
    }
  }, [isOpen, pwBatch, verticalId]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showToast('Pitch script copied to clipboard!', 'success');
  };

  const currentBatch = pwBatch || data?.pw_batch;
  const currentVertical = data?.vertical;
  const adv = data?.competitive_advantage;
  const templates = data?.pitch_templates;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Competitive Intel: Our Institute vs PW (${currentBatch?.batch_name || 'Batch'})`}
      maxWidth="max-w-4xl"
    >
      {loading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-400 font-bold mt-2">Synthesizing head-to-head comparison...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Top Head-to-Head Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* PW Column */}
            <div className="p-5 rounded-2xl bg-orange-50/70 border border-orange-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-orange-900 bg-orange-200/80 px-2 py-0.5 rounded-md">
                  Competitor (PW)
                </span>
                <span className="text-xs font-black text-slate-700">₹{currentBatch?.discounted_fees?.toLocaleString('en-IN')}</span>
              </div>
              <h4 className="font-black text-base text-orange-950">{currentBatch?.batch_name}</h4>
              <p className="text-xs text-orange-800 leading-relaxed">
                Mass broadcast model with 500-1,000 students per live lecture. Affordable but limited personal mentoring.
              </p>
              <div className="text-[11px] text-orange-900 font-semibold space-y-1 pt-1">
                <p>• PWSAT Scholarship: 25%-75% waiver</p>
                <p>• Estimated Batch Success: ~18-22% (Mass ratio)</p>
              </div>
            </div>

            {/* Our Institute Column */}
            <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-blue-900 bg-blue-200/80 px-2 py-0.5 rounded-md">
                  Our Institute Advantage
                </span>
                <span className="text-xs font-black text-blue-700">₹{currentVertical?.base_fee?.toLocaleString('en-IN')}</span>
              </div>
              <h4 className="font-black text-base text-blue-950">{currentVertical?.vertical_name}</h4>
              <p className="text-xs text-blue-800 leading-relaxed">
                High-touch personalized cohort (30-40 students). Daily 2-hour 1-on-1 doubt solving with IITian/AIIMS mentors.
              </p>
              <div className="text-[11px] text-blue-900 font-semibold space-y-1 pt-1">
                <p>• Merit Scholarship + 0% No-Cost EMI</p>
                <p>• Verified Selection Rate: {currentVertical?.success_rate_percentage || 91.8}%</p>
              </div>
            </div>
          </div>

          {/* Feature Matrix Table */}
          <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
            <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between text-xs font-black">
              <span>Core Operational Matrix Comparison</span>
              <span className="text-[10px] text-orange-300 uppercase">Counselor Pitch Counter</span>
            </div>
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase">
                  <th className="py-2.5 px-4">Parameter</th>
                  <th className="py-2.5 px-4">Physics Wallah (PW)</th>
                  <th className="py-2.5 px-4">Our Institute</th>
                  <th className="py-2.5 px-4 text-right">Advantage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {adv?.features_comparison?.map((f, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60">
                    <td className="py-2.5 px-4 font-bold text-slate-900">{f.feature}</td>
                    <td className="py-2.5 px-4 text-slate-600">{f.pw}</td>
                    <td className="py-2.5 px-4 font-bold text-blue-700">{f.ours}</td>
                    <td className="py-2.5 px-4 text-right">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black">
                        {f.advantage}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 6: PW Pitch Counter Templates */}
          {templates && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black uppercase text-slate-700 tracking-wider flex items-center gap-1.5">
                  <MessageSquareQuote className="w-4 h-4 text-orange-500" />
                  <span>Section 6: PW Objection Handling Scripts (Hinglish)</span>
                </h4>
                <span className="text-[10px] text-slate-400 font-bold">1-Click Copy for Calling</span>
              </div>

              {/* Template Tabs */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTemplateTab('template_1')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activeTemplateTab === 'template_1'
                      ? 'bg-orange-500 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  1. PW Fee Mention
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTemplateTab('template_2')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activeTemplateTab === 'template_2'
                      ? 'bg-orange-500 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  2. PWSAT Scholarship
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTemplateTab('template_3')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activeTemplateTab === 'template_3'
                      ? 'bg-orange-500 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  3. Head-to-Head Why Us
                </button>
              </div>

              {/* Script Box */}
              <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 text-xs leading-relaxed relative group">
                <p className="whitespace-pre-line font-medium pr-8">
                  {activeTemplateTab === 'template_1' && templates.template_1_general_comparison.script}
                  {activeTemplateTab === 'template_2' && templates.template_2_scholarship_counter.script}
                  {activeTemplateTab === 'template_3' && templates.template_3_head_to_head.script}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    const text =
                      activeTemplateTab === 'template_1'
                        ? templates.template_1_general_comparison.script
                        : activeTemplateTab === 'template_2'
                        ? templates.template_2_scholarship_counter.script
                        : templates.template_3_head_to_head.script;
                    copyToClipboard(text);
                  }}
                  className="absolute top-3 right-3 p-2 rounded-xl bg-slate-800 hover:bg-orange-500 text-slate-300 hover:text-white transition-all shadow-md"
                  title="Copy Script"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Close Action */}
          <div className="flex justify-end pt-2 border-t border-slate-100">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
            >
              Close Comparison
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
