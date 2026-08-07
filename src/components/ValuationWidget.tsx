import { useState } from 'react';
import { Calculator, TrendingUp, DollarSign, Percent, BarChart2, RefreshCw } from 'lucide-react';

export default function ValuationWidget() {
  const [revenue, setRevenue] = useState(50); // $50M
  const [growth, setGrowth] = useState(15); // 15% CAGR
  const [margin, setMargin] = useState(25); // 25% EBITDA Margin
  const [multiple, setMultiple] = useState(12); // 12x EV/EBITDA
  const [wacc, setWacc] = useState(9.5); // 9.5% WACC

  // Calculations
  const ebitda = (revenue * (margin / 100));
  const enterpriseValue = ebitda * multiple;
  const year3Revenue = revenue * Math.pow(1 + growth / 100, 3);
  const year3Ebitda = year3Revenue * (margin / 100);
  const exitValue = year3Ebitda * multiple;
  const impliedIRR = ((Math.pow(exitValue / enterpriseValue, 1 / 3) - 1) * 100);

  const handleReset = () => {
    setRevenue(50);
    setGrowth(15);
    setMargin(25);
    setMultiple(12);
    setWacc(9.5);
  };

  return (
    <div className="p-6 rounded-2xl bg-neutral-950/60 border border-neutral-800/80">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-neutral-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              <span>Financial Modeling & Valuation</span>
              <span className="text-[10px] font-mono font-medium uppercase text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">
                IB Interactive
              </span>
            </h3>
            <p className="text-[11px] text-neutral-400">
              EV / EBITDA & DCF Multiples Estimator
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="px-2.5 py-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[11px] font-mono text-neutral-300 flex items-center gap-1.5 transition-colors"
        >
          <RefreshCw className="w-3 h-3 text-neutral-400" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Sliders Input Column */}
        <div className="lg:col-span-7 space-y-4">
          {/* Revenue */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-neutral-400">Base LTM Revenue</span>
              <span className="text-white font-semibold">${revenue}M</span>
            </div>
            <input
              type="range"
              min="10"
              max="250"
              step="5"
              value={revenue}
              onChange={(e) => setRevenue(Number(e.target.value))}
              className="w-full h-1.5 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-neutral-200 border border-neutral-800"
            />
          </div>

          {/* Growth Rate */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-neutral-400">3-Yr Revenue CAGR</span>
              <span className="text-white font-semibold">{growth}%</span>
            </div>
            <input
              type="range"
              min="5"
              max="40"
              step="1"
              value={growth}
              onChange={(e) => setGrowth(Number(e.target.value))}
              className="w-full h-1.5 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-neutral-200 border border-neutral-800"
            />
          </div>

          {/* EBITDA Margin */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-neutral-400">EBITDA Margin</span>
              <span className="text-white font-semibold">{margin}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="50"
              step="1"
              value={margin}
              onChange={(e) => setMargin(Number(e.target.value))}
              className="w-full h-1.5 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-neutral-200 border border-neutral-800"
            />
          </div>

          {/* Valuation Multiple */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-neutral-400">Target EV / EBITDA Multiple</span>
              <span className="text-white font-semibold">{multiple}x</span>
            </div>
            <input
              type="range"
              min="6"
              max="24"
              step="0.5"
              value={multiple}
              onChange={(e) => setMultiple(Number(e.target.value))}
              className="w-full h-1.5 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-neutral-200 border border-neutral-800"
            />
          </div>
        </div>

        {/* Calculated Results Panel */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-neutral-900/50 border border-neutral-800/80 flex flex-col justify-between space-y-3">
          <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-semibold pb-2 border-b border-neutral-800 flex justify-between items-center">
            <span>Implied Output</span>
            <span className="text-neutral-500">Valuation Metrics</span>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center p-2.5 rounded-lg bg-neutral-950/60 border border-neutral-800/60">
              <span className="text-xs text-neutral-400">Implied LTM EBITDA</span>
              <span className="text-xs font-bold font-mono text-white">${ebitda.toFixed(1)}M</span>
            </div>

            <div className="flex justify-between items-center p-2.5 rounded-lg bg-neutral-900 border border-neutral-800">
              <span className="text-xs text-neutral-300 font-medium">Implied Enterprise Value</span>
              <span className="text-sm font-bold font-mono text-white">${enterpriseValue.toFixed(1)}M</span>
            </div>

            <div className="flex justify-between items-center p-2.5 rounded-lg bg-neutral-950/60 border border-neutral-800/60">
              <span className="text-xs text-neutral-400">3-Yr Projected Exit EV</span>
              <span className="text-xs font-bold font-mono text-white">${exitValue.toFixed(1)}M</span>
            </div>

            <div className="flex justify-between items-center p-2.5 rounded-lg bg-neutral-900 border border-neutral-800">
              <span className="text-xs text-neutral-300 font-medium">Implied 3-Yr IRR</span>
              <span className="text-xs font-bold font-mono text-white">+{impliedIRR.toFixed(1)}%</span>
            </div>
          </div>

          <p className="text-[10px] text-neutral-500 leading-snug pt-1">
            *Demonstrating core quantitative competency in corporate valuation & financial modeling.
          </p>
        </div>

      </div>
    </div>
  );
}
