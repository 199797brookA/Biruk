import React, { useState } from 'react';
import { LayoutGrid, Grid3X3, Rows, X, SlidersHorizontal, Sparkles, Video, Filter, ShieldCheck, Search, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Property, SearchFilters } from '../types';
import { PropertyCard } from './PropertyCard';
import { SupportedLanguage, TRANSLATIONS } from '../i18n/translations';

interface DualViewBrowserProps {
  properties: Property[];
  filters: SearchFilters;
  onFilterChange: (updated: Partial<SearchFilters>) => void;
  onResetFilters: () => void;
  savedIds: string[];
  comparedIds: string[];
  onToggleSave: (property: Property) => void;
  onToggleCompare: (property: Property) => void;
  onSelectProperty: (property: Property) => void;
  onBookTour: (property: Property) => void;
  onOpenAdvancedFilters: () => void;
  selectedProperty: Property | null;
  currentLang?: SupportedLanguage;
}

export const DualViewBrowser: React.FC<DualViewBrowserProps> = ({
  properties,
  filters,
  onFilterChange,
  onResetFilters,
  savedIds,
  comparedIds,
  onToggleSave,
  onToggleCompare,
  onSelectProperty,
  onBookTour,
  onOpenAdvancedFilters,
  currentLang = 'en',
}) => {
  const [viewDensity, setViewDensity] = useState<'split' | 'grid-3' | 'grid-4'>('split');
  const [videoOnlyFilter, setVideoOnlyFilter] = useState<boolean>(false);
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  // Filter properties by video tour if videoOnlyFilter is on
  const displayedProperties = properties.filter(prop => {
    if (videoOnlyFilter && !prop.videoUrl) return false;
    return true;
  });

  // Sorting
  const sortedProperties = [...displayedProperties].sort((a, b) => {
    if (filters.sortBy === 'price_asc') return a.price - b.price;
    if (filters.sortBy === 'price_desc') return b.price - a.price;
    if (filters.sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (filters.sortBy === 'sqft_desc') return b.specs.sqft - a.specs.sqft;
    const aFeatured = a.badges.includes('Featured') ? 1 : 0;
    const bFeatured = b.badges.includes('Featured') ? 1 : 0;
    return bFeatured - aFeatured;
  });

  const activeFilterCount =
    (filters.city ? 1 : 0) +
    (filters.maxPrice < 5000000 ? 1 : 0) +
    (filters.minBeds > 0 ? 1 : 0) +
    (filters.minBaths > 0 ? 1 : 0) +
    filters.propertyTypes.length +
    filters.amenities.length +
    (filters.keyword ? 1 : 0) +
    (videoOnlyFilter ? 1 : 0);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-36 lg:pt-44 pb-16 space-y-10">
      {/* Header & Controls with Spacious Layout */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200/80 dark:border-slate-800/80 pb-6"
      >
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            {t.portfolioTitle}
            <span className="px-3.5 py-1 rounded-full bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 text-xs font-extrabold border border-indigo-500/20 shadow-sm">
              {sortedProperties.length} {t.verifiedHomes}
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 font-medium">
            <ShieldCheck className="w-4 h-4 text-indigo-500" />
            {filters.city && filters.city !== 'All Cities' ? `Showing curated listings in ${filters.city}` : 'Showing exclusive luxury homes across prime metropolitan markets'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Video Tour Toggle Button */}
          <button
            onClick={() => setVideoOnlyFilter(!videoOnlyFilter)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all flex items-center gap-2 border ${
              videoOnlyFilter
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-500/30'
                : 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-500'
            }`}
          >
            <Video className={`w-4 h-4 ${videoOnlyFilter ? 'text-white animate-pulse' : 'text-indigo-500'}`} />
            <span>{t.videoTours}</span>
            <span className="px-2 py-0.5 rounded-lg bg-white/20 text-[10px] font-bold">
              {properties.filter(p => p.videoUrl).length}
            </span>
          </button>

          {/* Advanced Filters Trigger Button */}
          <button
            onClick={onOpenAdvancedFilters}
            className="px-4 py-2.5 rounded-2xl bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 text-xs font-extrabold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
            {t.filters}
            {activeFilterCount > 0 && (
              <span className="w-4.5 h-4.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Grid View Switcher */}
          <div className="flex items-center gap-1 p-1.5 bg-slate-100/80 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewDensity('split')}
              title="Split Feed + Sidebar View"
              className={`p-2 rounded-xl text-xs font-bold transition-all ${
                viewDensity === 'split'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Rows className="w-4 h-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewDensity('grid-3')}
              title="3 Column Grid"
              className={`p-2 rounded-xl text-xs font-bold transition-all ${
                viewDensity === 'grid-3'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewDensity('grid-4')}
              title="4 Column Grid"
              className={`p-2 rounded-xl text-xs font-bold transition-all ${
                viewDensity === 'grid-4'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Sort Selector */}
          <select
            value={filters.sortBy}
            onChange={(e) => onFilterChange({ sortBy: e.target.value as any })}
            className="bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 rounded-2xl px-4 py-2.5 text-xs font-extrabold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-sm"
          >
            <option value="featured">Sort: {t.featured}</option>
            <option value="price_asc">{t.priceLowHigh}</option>
            <option value="price_desc">{t.priceHighLow}</option>
            <option value="newest">{t.newest}</option>
            <option value="sqft_desc">{t.largestSqft}</option>
          </select>
        </div>
      </motion.div>

      {/* Active Filter Chips Bar */}
      {activeFilterCount > 0 && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="flex flex-wrap items-center gap-3 text-xs bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-sm"
        >
          <span className="font-extrabold text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <Filter className="w-4 h-4 text-indigo-500" /> {t.activeFilters}
          </span>
          {filters.city && filters.city !== 'All Cities' && (
            <span className="px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 font-bold border border-indigo-200 dark:border-indigo-800 flex items-center gap-2">
              City: {filters.city}
              <button onClick={() => onFilterChange({ city: 'All Cities' })} className="hover:text-indigo-800 dark:hover:text-indigo-200"><X className="w-3.5 h-3.5" /></button>
            </span>
          )}
          {videoOnlyFilter && (
            <span className="px-3.5 py-1.5 rounded-full bg-indigo-600 text-white font-extrabold flex items-center gap-2 shadow-sm">
              <Video className="w-3.5 h-3.5" /> With HD Video Tour
              <button onClick={() => setVideoOnlyFilter(false)}><X className="w-3.5 h-3.5" /></button>
            </span>
          )}
          {filters.maxPrice < 5000000 && (
            <span className="px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 font-bold border border-indigo-200 dark:border-indigo-800 flex items-center gap-2">
              Under ${(filters.maxPrice / 1000).toFixed(0)}k
              <button onClick={() => onFilterChange({ maxPrice: 5000000 })}><X className="w-3.5 h-3.5" /></button>
            </span>
          )}
          {filters.amenities.map((a) => (
            <span key={a} className="px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border border-slate-200 dark:border-slate-700 flex items-center gap-2">
              {a}
              <button onClick={() => onFilterChange({ amenities: filters.amenities.filter(item => item !== a) })}><X className="w-3.5 h-3.5" /></button>
            </span>
          ))}
          <button
            onClick={() => {
              onResetFilters();
              setVideoOnlyFilter(false);
            }}
            className="text-xs font-bold text-rose-500 hover:text-rose-600 ml-auto underline transition-colors"
          >
            {t.clearAll}
          </button>
        </motion.div>
      )}

      {/* Main Content Area: Split View (Feed + Sidebar) or Grid View */}
      {sortedProperties.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-16 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-6 shadow-sm"
        >
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center mx-auto shadow-sm">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-xl font-black text-slate-900 dark:text-white">{t.noHomesFound}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {t.noHomesDesc}
            </p>
          </div>
          <button
            onClick={() => {
              onResetFilters();
              setVideoOnlyFilter(false);
            }}
            className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-md transition-all"
          >
            {t.resetFilters}
          </button>
        </motion.div>
      ) : viewDensity === 'split' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Feed Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>1–{sortedProperties.length} of 1,021 properties for {filters.listingType === 'rent' ? 'rent' : 'sale'}</span>
            </div>

            <AnimatePresence>
              {sortedProperties.map((prop, idx) => (
                <motion.div
                  key={prop.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.25) }}
                >
                  <PropertyCard
                    property={prop}
                    layoutMode="horizontal"
                    isSaved={savedIds.includes(prop.id)}
                    isCompared={comparedIds.includes(prop.id)}
                    onToggleSave={onToggleSave}
                    onToggleCompare={onToggleCompare}
                    onSelectProperty={onSelectProperty}
                    onBookTour={onBookTour}
                    currentLang={currentLang}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Right Sidebar: Advanced Filters Card (Matching uploaded screenshot) */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg p-6 space-y-5 text-slate-900 dark:text-white">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 font-black text-sm tracking-tight">
                  <SlidersHorizontal className="w-4 h-4 text-rose-500" />
                  <span>Advanced Filters</span>
                </div>
                <button
                  onClick={onResetFilters}
                  className="text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                >
                  Clear all
                </button>
              </div>

              <div className="space-y-4 text-xs font-bold">
                {/* Location */}
                <div className="flex items-center justify-between py-1">
                  <span className="text-slate-600 dark:text-slate-400 font-semibold">Location</span>
                  <input
                    type="text"
                    placeholder="region, zone or district"
                    value={filters.city === 'All Cities' ? '' : filters.city}
                    onChange={(e) => onFilterChange({ city: e.target.value })}
                    className="w-44 text-right bg-transparent placeholder-slate-400 focus:outline-none text-slate-900 dark:text-white font-bold"
                  />
                </div>

                {/* Category */}
                <div className="flex items-center justify-between py-1 border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  <span className="text-slate-600 dark:text-slate-400 font-semibold">Category</span>
                  <select
                    value={filters.listingType}
                    onChange={(e) => onFilterChange({ listingType: e.target.value as any })}
                    className="bg-transparent text-right font-bold text-indigo-600 dark:text-indigo-400 focus:outline-none cursor-pointer"
                  >
                    <option value="rent">For Rent</option>
                    <option value="buy">For Sale</option>
                    <option value="sold">Sold</option>
                  </select>
                </div>

                {/* Type */}
                <div className="flex items-center justify-between py-1 border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  <span className="text-slate-600 dark:text-slate-400 font-semibold">Type</span>
                  <select
                    value={filters.propertyTypes[0] || ''}
                    onChange={(e) => onFilterChange({ propertyTypes: e.target.value ? [e.target.value as any] : [] })}
                    className="bg-transparent text-right font-bold text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer"
                  >
                    <option value="">House / All Types</option>
                    <option value="Single Family">Single Family</option>
                    <option value="Condo">Condo</option>
                    <option value="Townhouse">Townhouse</option>
                    <option value="Luxury Villa">Luxury Villa</option>
                    <option value="Penthouse">Penthouse</option>
                  </select>
                </div>

                {/* Price range */}
                <div className="flex items-center justify-between py-1 border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  <span className="text-slate-600 dark:text-slate-400 font-semibold">Price range</span>
                  <select
                    value={filters.maxPrice}
                    onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
                    className="bg-transparent text-right font-bold text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer"
                  >
                    <option value={5000000}>Any price</option>
                    <option value={3000}>Under $3,000/mo</option>
                    <option value={5000}>Under $5,000/mo</option>
                    <option value={1000000}>Under $1,000,000</option>
                    <option value={3000000}>Under $3,000,000</option>
                  </select>
                </div>

                {/* Bedrooms */}
                <div className="flex items-center justify-between py-1 border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  <span className="text-slate-600 dark:text-slate-400 font-semibold">Bedrooms</span>
                  <select
                    value={filters.minBeds}
                    onChange={(e) => onFilterChange({ minBeds: Number(e.target.value) })}
                    className="bg-transparent text-right font-bold text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer"
                  >
                    <option value={0}>Any beds</option>
                    <option value={1}>1+ beds</option>
                    <option value={2}>2+ beds</option>
                    <option value={3}>3+ beds</option>
                    <option value={4}>4+ beds</option>
                  </select>
                </div>

                {/* Furnishing */}
                <div className="flex items-center justify-between py-1 border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  <span className="text-slate-600 dark:text-slate-400 font-semibold">Furnishing</span>
                  <span className="text-slate-400">Any</span>
                </div>

                {/* Serviced */}
                <div className="flex items-center justify-between py-1 border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  <span className="text-slate-600 dark:text-slate-400 font-semibold">Serviced</span>
                  <span className="text-slate-400">Any</span>
                </div>

                {/* Keywords */}
                <div className="flex items-center justify-between py-1 border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  <span className="text-slate-600 dark:text-slate-400 font-semibold">Keywords</span>
                  <input
                    type="text"
                    placeholder="e.g. pool, BQ, gym"
                    value={filters.keyword || ''}
                    onChange={(e) => onFilterChange({ keyword: e.target.value })}
                    className="w-36 text-right bg-transparent placeholder-slate-400 focus:outline-none text-slate-900 dark:text-white font-bold"
                  />
                </div>
              </div>

              {/* Red Search CTA Button matching user reference image */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {}}
                className="w-full py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-rose-600/25 transition-all mt-4"
              >
                <Search className="w-4 h-4" /> Search
              </motion.button>
            </div>
          </div>
        </div>
      ) : (
        <motion.div 
          layout
          className={`grid gap-8 ${
            viewDensity === 'grid-4'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence>
            {sortedProperties.map((prop, idx) => (
              <motion.div
                key={prop.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.3) }}
              >
                <PropertyCard
                  property={prop}
                  isSaved={savedIds.includes(prop.id)}
                  isCompared={comparedIds.includes(prop.id)}
                  onToggleSave={onToggleSave}
                  onToggleCompare={onToggleCompare}
                  onSelectProperty={onSelectProperty}
                  onBookTour={onBookTour}
                  currentLang={currentLang}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};
