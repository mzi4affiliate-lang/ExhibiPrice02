import React, { useState, useEffect, useCallback } from 'react';
import { PricingResult } from '../types';
import { 
  BASE_PRICE_PER_M2, 
  MIN_PRICE_PER_M2, 
  START_AREA_M2, 
  MAX_AREA_M2,
  DISCOUNT_STEP_M2, 
  DISCOUNT_RATE_PER_STEP 
} from '../constants';

interface Props {
  onResultChange: (result: PricingResult) => void;
}

export const PriceCalculator: React.FC<Props> = ({ onResultChange }) => {
  const [area, setArea] = useState<number>(START_AREA_M2);

  const calculatePricing = useCallback((m2: number): PricingResult => {
    // Logic: Every 5m2 above 25m2 adds 5% discount
    const steps = Math.floor((m2 - START_AREA_M2) / DISCOUNT_STEP_M2);
    const discountFactor = Math.max(0, steps * DISCOUNT_RATE_PER_STEP);
    
    let pricePerM2 = BASE_PRICE_PER_M2 * (1 - discountFactor);
    if (pricePerM2 < MIN_PRICE_PER_M2) pricePerM2 = MIN_PRICE_PER_M2;

    const totalCost = m2 * pricePerM2;
    const baseTotal = m2 * BASE_PRICE_PER_M2;
    const savings = Math.max(0, baseTotal - totalCost);
    const discountPercentage = ((BASE_PRICE_PER_M2 - pricePerM2) / BASE_PRICE_PER_M2) * 100;

    return {
      area: m2,
      pricePerM2,
      totalCost,
      discountPercentage,
      savings
    };
  }, []);

  useEffect(() => {
    const result = calculatePricing(area);
    onResultChange(result);
  }, [area, calculatePricing, onResultChange]);

  const result = calculatePricing(area);

  const handleManualInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value === '' ? 0 : parseInt(e.target.value, 10);
    if (!isNaN(val)) {
      setArea(Math.min(val, MAX_AREA_M2));
    }
  };

  const handleBlur = () => {
    if (area < START_AREA_M2) setArea(START_AREA_M2);
    if (area > MAX_AREA_M2) setArea(MAX_AREA_M2);
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
      <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
        </svg>
        Floor Space Configurator
      </h2>

      <div className="space-y-8">
        <div>
          <div className="flex justify-between items-end mb-4">
            <label className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Requested Area</label>
            <div className="text-right flex items-center justify-end">
                <input
                  type="number"
                  min={START_AREA_M2}
                  max={MAX_AREA_M2}
                  value={area || ''}
                  onChange={handleManualInputChange}
                  onBlur={handleBlur}
                  className="text-4xl font-black text-slate-900 bg-transparent border-b-2 border-dashed border-slate-200 focus:border-indigo-500 focus:outline-none w-24 text-right pr-1 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <span className="text-slate-400 font-bold ml-1 text-lg">m²</span>
            </div>
          </div>
          
          <input
            type="range"
            min={START_AREA_M2}
            max={MAX_AREA_M2}
            step="1"
            value={area}
            onChange={(e) => setArea(Number(e.target.value))}
            className="w-full h-3 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <div className="flex justify-between mt-2 text-xs font-bold text-slate-400">
            <span>{START_AREA_M2} m²</span>
            <span>{MAX_AREA_M2} m²</span>
          </div>
        </div>

        <div className="pt-4">
          <div className="bg-slate-900 rounded-2xl p-8 text-center shadow-xl shadow-slate-200">
            <p className="text-indigo-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">Estimated Investment</p>
            <p className="text-5xl font-black text-white mb-1">
              {result.totalCost.toLocaleString(undefined, { maximumFractionDigits: 0 })} <span className="text-2xl font-normal opacity-60">SAR</span>
            </p>
            <p className="text-indigo-300 text-sm font-medium mb-4">
              {result.pricePerM2.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} SAR per m²
            </p>
            {result.discountPercentage > 0 && (
              <div className="inline-flex items-center px-4 py-1 bg-emerald-500/10 rounded-full">
                 <span className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest">
                   {result.discountPercentage.toFixed(0)}% Volume Discount Applied
                 </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};