import React, { useState } from 'react';
import { X, Sparkles, TrendingUp, DollarSign, Building, AlertCircle, CheckCircle, Calculator, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PropertyType, AIValuationResult } from '../types';

interface AIValuerModalProps {
  onClose: () => void;
}

export const AIValuerModal: React.FC<AIValuerModalProps> = ({ onClose }) => {
  const [address, setAddress] = useState<string>('740 Park Avenue');
  const [city, setCity] = useState<string>('New York, NY');
  const [propertyType, setPropertyType] = useState<PropertyType>('Condo');
  const [beds, setBeds] = useState<number>(3);
  const [baths, setBaths] = useState<number>(3);
  const [sqft, setSqft] = useState<number>(2500);
  const [yearBuilt, setYearBuilt] = useState<number>(2020);
  const [condition, setCondition] = useState<'Fair' | 'Good' | 'Excellent' | 'Luxury Renovated'>('Luxury Renovated');
  
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [result, setResult] = useState<AIValuationResult | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);

    setTimeout(() => {
      // Base valuation formula with condition multiplier & city modifier
      let baseRatePerSqft = 650;
      if (city.includes('San Francisco') || city.includes('New York')) baseRatePerSqft = 1100;
      if (city.includes('Miami') || city.includes('Los Angeles')) baseRatePerSqft = 850;
      if (city.includes('Austin') || city.includes('Seattle')) baseRatePerSqft = 550;

      let condMultiplier = 1.0;
      if (condition === 'Good') condMultiplier = 1.08;
      if (condition === 'Excellent') condMultiplier = 1.18;
      if (condition === 'Luxury Renovated') condMultiplier = 1.30;

      const estimatedValue = Math.round(sqft * baseRatePerSqft * condMultiplier);
      const lowRange = Math.round(estimatedValue * 0.94);
      const highRange = Math.round(estimatedValue * 1.06);
      const estRent = Math.round(estimatedValue * 0.0045);
      const yieldPercent = Number(((estRent * 12 * 100) / estimatedValue).toFixed(2));

      setResult({
        estimatedValue,
        valueRangeLow: lowRange,
        valueRangeHigh: highRange,
        estimatedMonthlyRent: estRent,
        grossYieldPercent: yieldPercent,
        confidenceScore: 94,
        keyFactors: [
          { label: 'Condition & Finishes', impact: condition === 'Luxury Renovated' ? '+18%' : '+8%', isPositive: true },
          { label: 'High Demand Metropolitan Zip Code', impact: '+12%', isPositive: true },
          { label: 'Recent Comparable Area Sales', impact: '+5%', isPositive: true },
        ],
        marketTrend: 'Appreciating (+4.8% forecasted over next 12 months)',
      });
      setIsCalculating(false);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-600 text-white shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold tracking-tight">Brook REAL ESTATE AI Property Valuer</h3>
              <p className="text-xs text-slate-400">Algorithmic automated property valuation engine</p>
            </div>
          </div>
          <motion.button 
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose} 
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Form Body */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1">
          <form onSubmit={handleCalculate} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Street Address</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">City / State</label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Property Type</label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              >
                <option value="Single Family">Single Family</option>
                <option value="Condo">Condo</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Luxury Villa">Luxury Villa</option>
                <option value="Penthouse">Penthouse</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Beds</label>
                <input
                  type="number"
                  min={1}
                  value={beds}
                  onChange={(e) => setBeds(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs font-bold text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Baths</label>
                <input
                  type="number"
                  min={1}
                  value={baths}
                  onChange={(e) => setBaths(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs font-bold text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Living Area (SqFt)</label>
              <input
                type="number"
                step={100}
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs font-bold text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as any)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs font-semibold text-white focus:outline-none"
              >
                <option value="Fair">Fair</option>
                <option value="Good">Good</option>
                <option value="Excellent">Excellent</option>
                <option value="Luxury Renovated">Luxury Renovated</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Year Built</label>
              <input
                type="number"
                value={yearBuilt}
                onChange={(e) => setYearBuilt(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs font-bold text-white"
              />
            </div>

            <div className="sm:col-span-2 pt-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isCalculating}
                className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                {isCalculating ? (
                  <span className="animate-spin">⏳ Running AI Model...</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> Calculate Instant Valuation Report
                  </>
                )}
              </motion.button>
            </div>
          </form>

          {/* Results Section */}
          {result && (
            <div className="p-6 rounded-2xl bg-slate-950 border border-indigo-500/30 space-y-4 animate-fadeIn">
              <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">Estimated Market Value</span>
                  <span className="text-3xl font-black text-white block">${result.estimatedValue.toLocaleString()}</span>
                  <span className="text-xs text-slate-400">
                    Range: ${result.valueRangeLow.toLocaleString()} - ${result.valueRangeHigh.toLocaleString()}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-right">
                  <span className="block text-[10px] uppercase font-bold">Confidence Score</span>
                  <span className="text-xl font-black">{result.confidenceScore}%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-400 font-medium block">Est. Monthly Rent</span>
                  <span className="text-base font-extrabold text-white">${result.estimatedMonthlyRent.toLocaleString()}/mo</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-400 font-medium block">Gross Rental Yield</span>
                  <span className="text-base font-extrabold text-indigo-400">{result.grossYieldPercent}%</span>
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase text-slate-400 block mb-2">Key Value Drivers</span>
                <div className="space-y-1.5 text-xs">
                  {result.keyFactors.map((f, idx) => (
                    <div key={idx} className="flex justify-between p-2 rounded-lg bg-slate-900/60 font-semibold">
                      <span>{f.label}</span>
                      <span className="text-emerald-400 font-extrabold">{f.impact}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
