import React from 'react';
import { X, SlidersHorizontal, RotateCcw, Check, Sparkles } from 'lucide-react';
import { SearchFilters, PropertyType } from '../types';
import { ALL_AMENITIES } from '../data/mockProperties';

interface AdvancedFilterModalProps {
  filters: SearchFilters;
  onFilterChange: (updated: Partial<SearchFilters>) => void;
  onResetFilters: () => void;
  onClose: () => void;
  totalFilteredCount: number;
}

export const AdvancedFilterModal: React.FC<AdvancedFilterModalProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  onClose,
  totalFilteredCount,
}) => {
  const handleAmenityToggle = (amenity: string) => {
    const current = filters.amenities;
    if (current.includes(amenity)) {
      onFilterChange({ amenities: current.filter((a) => a !== amenity) });
    } else {
      onFilterChange({ amenities: [...current, amenity] });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-600/10 text-indigo-500 border border-indigo-500/30">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold tracking-tight">Advanced Property Filters</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Refine search by specs, amenities & keywords</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1 text-xs">
          {/* Keyword Search Input */}
          <div>
            <label className="block font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Keyword / Architectural Terms
            </label>
            <input
              type="text"
              placeholder="e.g. Waterfront, Wine Cellar, Solar, Pool, Golden Gate..."
              value={filters.keyword}
              onChange={(e) => onFilterChange({ keyword: e.target.value })}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>

          {/* Living Area SqFt Slider */}
          <div>
            <div className="flex justify-between font-bold text-slate-500 dark:text-slate-400 mb-1">
              <span>Minimum Living Area (SqFt)</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">{filters.minSqft.toLocaleString()} sq ft</span>
            </div>
            <input
              type="range"
              min={0}
              max={10000}
              step={250}
              value={filters.minSqft}
              onChange={(e) => onFilterChange({ minSqft: Number(e.target.value) })}
              className="w-full accent-indigo-600 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-semibold">
              <span>0 sqft</span>
              <span>5,000 sqft</span>
              <span>10,000+ sqft</span>
            </div>
          </div>

          {/* Search Radius */}
          <div>
            <div className="flex justify-between font-bold text-slate-500 dark:text-slate-400 mb-1">
              <span>Search Radius</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">{filters.radiusMiles} miles</span>
            </div>
            <input
              type="range"
              min={5}
              max={50}
              step={5}
              value={filters.radiusMiles}
              onChange={(e) => onFilterChange({ radiusMiles: Number(e.target.value) })}
              className="w-full accent-indigo-600 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Amenities Multi-Select Grid */}
          <div>
            <label className="block font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Must-Have Amenities
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {ALL_AMENITIES.map((amenity) => {
                const isSelected = filters.amenities.includes(amenity);
                return (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => handleAmenityToggle(amenity)}
                    className={`p-3 rounded-xl border font-bold text-left transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                    }`}
                  >
                    <span>{amenity}</span>
                    {isSelected && <Check className="w-4 h-4 text-white" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
          <button
            onClick={onResetFilters}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-sm"
          >
            Show {totalFilteredCount} Properties
          </button>
        </div>
      </div>
    </div>
  );
};
