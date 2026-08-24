import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import {
  Award,
  DollarSign,
  Calculator,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export function PWScholarshipCalculator() {
  const [originalFees, setOriginalFees] = useState(14999);
  const [expectedScore, setExpectedScore] = useState(75);
  const [result, setResult] = useState(null);

  useEffect(() => {
    async function calculate() {
      try {
        const res = await api.checkPWScholarshipEligibility({
          original_fees: originalFees,
          expected_score_percent: expectedScore
        });
        setResult(res);
      } catch (err) {
        console.error('Scholarship calculation error', err);
      }
    }
    calculate();
  }, [originalFees, expectedScore]);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 lg:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-amber-100 text-amber-700">
              <Award className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              PWSAT Scholarship & Fee Simulator (Section 3)
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Calculate competitor fee after PWSAT discount (25% - 75%) and position our institutional merit counter-scholarship.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Controls */}
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
              <span>PW Base Course Fee:</span>
              <span className="font-black text-slate-900">₹{originalFees.toLocaleString('en-IN')}</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[8999, 11999, 14999, 24000].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setOriginalFees(f)}
                  className={`py-2 rounded-xl text-xs font-bold transition-all ${
                    originalFees === f
                      ? 'bg-orange-500 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  ₹{f.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
              <span>Expected PWSAT Test Score:</span>
              <span className="font-black text-orange-600">{expectedScore}% Score</span>
            </div>
            <input
              type="range"
              min="40"
              max="98"
              step="2"
              value={expectedScore}
              onChange={(e) => setExpectedScore(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1">
              <span>40% (25% Disc.)</span>
              <span>70% (50% Disc.)</span>
              <span>90%+ (75% Max Disc.)</span>
            </div>
          </div>
        </div>

        {/* Calculated Result Card */}
        {result && (
          <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-200/80 px-2.5 py-0.5 rounded-full">
                PWSAT Award Breakdown
              </span>
              <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                {result.scholarship_awarded_percentage}% Fee Waiver
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-white/90 p-3 rounded-xl border border-amber-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Scholarship Savings</span>
                <span className="text-sm font-black text-emerald-600">
                  -₹{result.scholarship_discount_amount?.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="bg-white/90 p-3 rounded-xl border border-amber-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">PW Final Net Fee</span>
                <span className="text-sm font-black text-slate-900">
                  ₹{result.final_payable_fees?.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-amber-200/80 flex items-center justify-between text-xs text-amber-950 font-bold">
              <span>6 Months 0% EMI:</span>
              <span className="font-black text-orange-600">₹{result.monthly_emi_amount?.toLocaleString('en-IN')}/month</span>
            </div>

            <p className="text-[11px] text-slate-600 italic">
              💡 <strong>Counselor Tip:</strong> Match or beat this by offering 40% Merit Scholarship + 1-on-1 Faculty Mentorship.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
