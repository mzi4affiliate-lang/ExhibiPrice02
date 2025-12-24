import React, { useState, useCallback } from 'react';
import { PriceCalculator } from './components/PriceCalculator';
import { PricingResult } from './types';

const App: React.FC = () => {
  const [currentPricing, setCurrentPricing] = useState<PricingResult | null>(null);

  const handlePricingChange = useCallback((result: PricingResult) => {
    setCurrentPricing(result);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFDFF]">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 leading-tight">ExhibiPrice</h1>
              <p className="text-[9px] font-bold text-indigo-500 uppercase tracking-[0.2em]">Exhibition Toolkit</p>
            </div>
          </div>
          <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
            Request Formal Quote
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 tracking-tight sm:text-5xl">
            Exhibition Pricing Calculator
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto font-medium">
            Dynamic pricing that scales with your vision. Every 5m² increment above 25m² unlocks further investment efficiency.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <PriceCalculator onResultChange={handlePricingChange} />
          </div>

          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2rem] p-8 text-white shadow-2xl shadow-indigo-100 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-8 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Quote Summary
                </h3>
                
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="text-indigo-100 font-medium">Selected Floor Space</span>
                    <span className="text-2xl font-black">{currentPricing?.area || 0} m²</span>
                  </div>

                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="text-indigo-100 font-medium">Effective Square Meter Rate</span>
                    <span className="text-lg font-bold">{currentPricing?.pricePerM2.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} SAR</span>
                  </div>

                  {currentPricing && currentPricing.savings > 0 && (
                    <div className="flex justify-between items-center border-b border-white/10 pb-4 text-emerald-300">
                      <span className="font-medium">Scaling Advantage</span>
                      <span className="text-lg font-bold">-{currentPricing.savings.toLocaleString(undefined, { maximumFractionDigits: 0 })} SAR</span>
                    </div>
                  )}

                  <div className="pt-4">
                    <p className="text-indigo-200 text-[10px] font-bold uppercase tracking-widest mb-1">Final Project Estimate</p>
                    <p className="text-5xl font-black">
                      {currentPricing?.totalCost.toLocaleString(undefined, { maximumFractionDigits: 0 })} <span className="text-xl font-medium opacity-60">SAR</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 bg-white/10 p-5 rounded-2xl border border-white/5">
                <p className="text-[11px] text-indigo-50 leading-relaxed italic opacity-80">
                  *This estimate includes structural build-out, standard flooring, and lighting. Final quote subject to design complexity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;