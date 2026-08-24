import React, { useState } from 'react';
import { MessageSquareQuote, Copy, Check, ChevronDown, ChevronUp, ShieldAlert, Sparkles } from 'lucide-react';

export default function ObjectionHandler({ objections = [] }) {
  const [copiedId, setCopiedId] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [activeCategory, setActiveCategory] = useState('ALL');

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const categories = ['ALL', ...new Set(objections.map(o => o.category).filter(Boolean))];

  const filtered = activeCategory === 'ALL'
    ? objections
    : objections.filter(o => o.category === activeCategory);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-amber-500/10 text-amber-700 rounded-xl">
            <MessageSquareQuote className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900">Live Call Objection Handling Simulator</h3>
            <p className="text-xs text-slate-500">1-Click proven talking points for parent & student hesitations</p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 text-xs rounded-full font-bold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Objection Cards Grid */}
      <div className="p-6 space-y-4">
        {filtered.map((obj) => {
          const isCopied = copiedId === obj.id;
          const isExpanded = expandedId === obj.id || expandedId === null; // Expanded by default or toggled

          return (
            <div
              key={obj.id}
              className="border border-slate-200 hover:border-indigo-300 rounded-xl overflow-hidden transition-all bg-white hover:shadow-md"
            >
              {/* Question Bar */}
              <div
                onClick={() => setExpandedId(expandedId === obj.id ? -1 : obj.id)}
                className="p-4 bg-slate-50/80 flex items-center justify-between cursor-pointer select-none"
              >
                <div className="flex items-center space-x-3">
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-indigo-100 text-indigo-800 uppercase tracking-wider">
                    {obj.category || 'Objection'}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900">{obj.question}</h4>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy(obj.id, obj.response);
                    }}
                    className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                      isCopied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                    }`}
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span className="text-[11px]">{isCopied ? 'Copied!' : 'Copy Script'}</span>
                  </button>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
              </div>

              {/* Counsellor Recommended Response */}
              {isExpanded && (
                <div className="p-4 bg-white border-t border-slate-100 space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Counsellor Talking Point (Factual & Empathetic):</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium pl-2 border-l-2 border-emerald-500">
                    {obj.response}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
