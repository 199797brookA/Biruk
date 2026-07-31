import React, { useState } from 'react';
import { Search, MapPin, DollarSign, BedDouble, SlidersHorizontal, Sparkles, Check, Video, Mic, ChevronDown, TrendingUp, Award, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { ListingType, PropertyType, SearchFilters } from '../types';
import { CITIES_LIST } from '../data/mockProperties';
import { SupportedLanguage, TRANSLATIONS } from '../i18n/translations';

interface HeroSectionProps {
  filters: SearchFilters;
  onFilterChange: (updated: Partial<SearchFilters>) => void;
  onOpenAdvancedFilters: () => void;
  totalResultsCount: number;
  currentLang: SupportedLanguage;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  filters,
  onFilterChange,
  onOpenAdvancedFilters,
  totalResultsCount,
  currentLang,
}) => {
  const [selectedCity, setSelectedCity] = useState(filters.city || 'All Cities');
  const [bgType, setBgType] = useState<'wave' | 'architectural'>('wave');
  const [isListening, setIsListening] = useState(false);
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  const startVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = currentLang === 'am' ? 'am-ET' : 'en-US';
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        onFilterChange({ keyword: transcript });
        setIsListening(false);
      };
      recognition.start();
    } else {
      alert('Voice search active! Speak property name or location.');
    }
  };

  const handleListingTypeChange = (type: ListingType) => {
    onFilterChange({ listingType: type });
  };

  const handleCitySelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedCity(val);
    onFilterChange({ city: val === 'All Cities' ? '' : val });
  };

  const handlePropertyTypeToggle = (type: PropertyType) => {
    const current = filters.propertyTypes;
    if (current.includes(type)) {
      onFilterChange({ propertyTypes: current.filter(t => t !== type) });
    } else {
      onFilterChange({ propertyTypes: [...current, type] });
    }
  };

  const propertyTypeOptions: PropertyType[] = [
    'Single Family',
    'Condo',
    'Townhouse',
    'Luxury Villa',
    'Penthouse'
  ];

  return (
    <div className="relative bg-slate-950 text-white pt-16 pb-28 lg:pt-20 lg:pb-36 transition-all overflow-visible">
      {/* Background Layer 1: Dynamic Video Backdrop */}
      <div className="absolute inset-0 z-0 opacity-30 mix-blend-screen overflow-hidden pointer-events-none">
        <video
          key={bgType}
          src={
            bgType === 'wave'
              ? "https://assets.mixkit.co/videos/preview/mixkit-abstract-glowing-lines-4156-large.mp4"
              : "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
          }
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center filter brightness-110 contrast-125"
        />
      </div>

      {/* Background Layer 2: Subtle Radial Gradients & Soft Lighting Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.25),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.2),transparent_50%)] z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[1px] z-0 pointer-events-none" />

      {/* Background Switcher Badge Pill */}
      <div className="absolute top-6 right-6 lg:right-12 z-20 flex items-center gap-2 bg-slate-900/90 backdrop-blur-xl p-1.5 rounded-2xl border border-slate-800 text-xs font-bold shadow-xl">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setBgType('wave')}
          className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all ${
            bgType === 'wave' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" /> Optical Wave
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setBgType('architectural')}
          className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all ${
            bgType === 'architectural' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Video className="w-3.5 h-3.5" /> Estate Video
        </motion.button>
      </div>

      {/* Main Two-Column Hero Grid (12-Column Grid) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pb-12">
          
          {/* Left Column (Headline, Tag, Micro Stats, Voice Search) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-7 text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" />
              {t.heroTag}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
              {t.heroTitlePrefix}{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-purple-200 to-white">
                Brook REAL ESTATE
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-xl">
              {t.heroDesc}
            </p>

            {/* Quick Action Pills & Live Counter */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startVoiceSearch}
                className={`px-4.5 py-2.5 rounded-2xl border text-xs font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
                  isListening
                    ? 'bg-rose-600 border-rose-400 text-white animate-pulse shadow-lg shadow-rose-600/40'
                    : 'bg-slate-900/80 border-slate-800 text-slate-200 hover:border-indigo-500/60 hover:text-white backdrop-blur-md'
                }`}
                title="Voice Search by speaking location or keyword"
              >
                <Mic className={`w-4 h-4 ${isListening ? 'animate-bounce text-white' : 'text-indigo-400'}`} />
                <span>{isListening ? 'Listening...' : 'Voice Search'}</span>
              </motion.button>

              <div className="flex items-center gap-2.5 text-xs font-bold text-slate-300 bg-slate-900/80 px-4.5 py-2.5 rounded-2xl border border-slate-800 backdrop-blur-md">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>{totalResultsCount} {t.verifiedHomes}</span>
              </div>
            </div>

            {/* Popular Preset Searches */}
            <div className="flex flex-wrap items-center gap-2 text-xs pt-2">
              <span className="text-slate-400 font-bold mr-1">{t.popularSearches}</span>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => onFilterChange({ amenities: ['Waterfront'] })}
                className="px-3.5 py-1.5 rounded-xl bg-slate-900/70 border border-slate-800 text-slate-300 hover:text-white hover:border-indigo-500/50 transition-colors flex items-center gap-1.5 backdrop-blur-md"
              >
                🌊 {t.waterfrontVillas}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => onFilterChange({ propertyTypes: ['Penthouse'] })}
                className="px-3.5 py-1.5 rounded-xl bg-slate-900/70 border border-slate-800 text-slate-300 hover:text-white hover:border-indigo-500/50 transition-colors flex items-center gap-1.5 backdrop-blur-md"
              >
                🏙️ {t.skyPenthouses}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => onFilterChange({ city: 'San Francisco' })}
                className="px-3.5 py-1.5 rounded-xl bg-slate-900/70 border border-slate-800 text-slate-300 hover:text-white hover:border-indigo-500/50 transition-colors backdrop-blur-md"
              >
                📍 SF
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => onFilterChange({ city: 'Miami' })}
                className="px-3.5 py-1.5 rounded-xl bg-slate-900/70 border border-slate-800 text-slate-300 hover:text-white hover:border-indigo-500/50 transition-colors backdrop-blur-md"
              >
                🌴 Miami
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column (Cinematic Luxury Villa Showcase Card with Floating Glass Overlay) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-indigo-500/30 shadow-2xl bg-slate-900 group">
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1200"
                  alt="Bel-Air Sky Villa"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
              </div>

              {/* Floating Glass Top Badge */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-white/20 text-xs font-black text-amber-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>FEATURED: $24.5M Bel-Air Villa</span>
              </div>

              {/* Floating Glass Bottom Info Pill */}
              <div className="absolute bottom-4 left-4 right-4 z-10 p-4 rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-white/10 flex items-center justify-between text-white">
                <div>
                  <h4 className="text-sm font-black text-white">The Bel-Air Glass Residence</h4>
                  <p className="text-xs text-slate-400">12,400 sqft • 6 Beds • Infinity Pool</p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-black">
                  <Award className="w-3.5 h-3.5 text-amber-300" /> 98.8% AI Match
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* OVERLAPPING SEARCH FILTER CARD */}
        {/* Negative margin-bottom so it partially overlaps the hero and the section below */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative z-20 -mb-28 lg:-mb-32 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-slate-200/80 dark:border-indigo-500/30 p-6 sm:p-8 text-slate-900 dark:text-white max-w-6xl mx-auto space-y-6"
        >
          {/* Header Tabs: Buy / Rent / Sold */}
          <div className="flex flex-wrap items-center justify-between border-b border-slate-200/60 dark:border-slate-800/60 pb-5 gap-4">
            <div className="flex items-center gap-2 p-1.5 bg-slate-100/90 dark:bg-slate-800/90 rounded-full border border-slate-200/50 dark:border-slate-700/50">
              {(['buy', 'rent', 'sold'] as ListingType[]).map((type) => (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  key={type}
                  onClick={() => handleListingTypeChange(type)}
                  className={`px-6 py-2 rounded-full text-xs font-extrabold capitalize transition-all ${
                    filters.listingType === type
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {t[type] || type}
                </motion.button>
              ))}
            </div>

            {/* Property Types Quick Selector Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider hidden sm:inline">Type:</span>
              {propertyTypeOptions.map((type) => {
                const isSelected = filters.propertyTypes.includes(type);
                return (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    key={type}
                    onClick={() => handlePropertyTypeToggle(type)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1 ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-white" />}
                    {type}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Search Inputs Grid (12-Column Layout) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
            {/* Location Dropdown (4 cols) */}
            <div className="md:col-span-4 space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-indigo-500" /> Location
              </label>
              <select
                value={selectedCity}
                onChange={handleCitySelect}
                className="w-full bg-slate-50/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 rounded-2xl px-4 py-3 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all cursor-pointer"
              >
                {CITIES_LIST.map((c) => (
                  <option key={c} value={c} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                    {c === 'All Cities' ? t.allCities : c}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range Slider (3 cols) */}
            <div className="md:col-span-3 space-y-2">
              <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5"><DollarSign className="w-4 h-4 text-indigo-500" /> {t.maxPrice}</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-black text-sm">
                  {filters.maxPrice >= 5000000 ? '$5M+' : `$${(filters.maxPrice / 1000).toLocaleString()}k`}
                </span>
              </div>
              <input
                type="range"
                min={100000}
                max={5000000}
                step={100000}
                value={filters.maxPrice}
                onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
                className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <span>$100k</span>
                <span>$2.5M</span>
                <span>$5M+</span>
              </div>
            </div>

            {/* Bedrooms & Bathrooms (3 cols) */}
            <div className="md:col-span-3 space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <BedDouble className="w-4 h-4 text-indigo-500" /> Beds & Baths
              </label>
              <div className="flex gap-2">
                <select
                  value={filters.minBeds}
                  onChange={(e) => onFilterChange({ minBeds: Number(e.target.value) })}
                  className="w-1/2 bg-slate-50/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 rounded-2xl px-3 py-3 text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value={0}>Beds: Any</option>
                  <option value={1}>1+ Beds</option>
                  <option value={2}>2+ Beds</option>
                  <option value={3}>3+ Beds</option>
                  <option value={4}>4+ Beds</option>
                </select>
                <select
                  value={filters.minBaths}
                  onChange={(e) => onFilterChange({ minBaths: Number(e.target.value) })}
                  className="w-1/2 bg-slate-50/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 rounded-2xl px-3 py-3 text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value={0}>Baths: Any</option>
                  <option value={1}>1+ Baths</option>
                  <option value={2}>2+ Baths</option>
                  <option value={3}>3+ Baths</option>
                </select>
              </div>
            </div>

            {/* Action Buttons (2 cols) */}
            <div className="md:col-span-2 flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenAdvancedFilters}
                className="p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors"
                title="More Filters"
              >
                <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(99, 102, 241, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {}}
                className="flex-1 py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 transition-all"
              >
                <Search className="w-4 h-4" />
                {t.search}
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Animated Bouncing Scroll Indicator at Bottom */}
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 flex flex-col items-center justify-center text-slate-400 text-xs font-bold gap-1 pt-12 cursor-pointer hover:text-white transition-colors"
          onClick={() => window.scrollTo({ top: window.innerHeight * 0.85, behavior: 'smooth' })}
        >
          <span>Scroll to Explore Luxury Estates</span>
          <ChevronDown className="w-4 h-4 text-indigo-400" />
        </motion.div>
      </div>
    </div>
  );
};
