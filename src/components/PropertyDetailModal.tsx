import React, { useState } from 'react';
import { 
  X, Heart, Scale, MapPin, BedDouble, Bath, Maximize2, Calendar, 
  Share2, CheckCircle2, ChevronLeft, ChevronRight, 
  Phone, Mail, Building, Video, Volume2, VolumeX, Maximize
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Property } from '../types';
import { MortgageCalculatorWidget } from './MortgageCalculatorWidget';
import { SupportedLanguage, TRANSLATIONS } from '../i18n/translations';

interface PropertyDetailModalProps {
  property: Property;
  isSaved: boolean;
  isCompared: boolean;
  onClose: () => void;
  onToggleSave: (property: Property) => void;
  onToggleCompare: (property: Property) => void;
  onOpenBookingModal: (property: Property) => void;
  currentLang?: SupportedLanguage;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  isSaved,
  isCompared,
  onClose,
  onToggleSave,
  onToggleCompare,
  onOpenBookingModal,
  currentLang = 'en',
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'video' | 'floorplans' | 'neighborhood' | 'mortgage' | 'history'>('overview');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeFloorLevelIndex, setActiveFloorLevelIndex] = useState<number>(0);
  const [agentInquiryMessage, setAgentInquiryMessage] = useState<string>('');
  const [inquirySent, setInquirySent] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  const formattedPrice = property.listingType === 'rent'
    ? `$${property.price.toLocaleString()}/mo`
    : `$${property.price.toLocaleString()}`;

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
    setTimeout(() => setInquirySent(false), 4000);
    setAgentInquiryMessage('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xl flex justify-center p-3 sm:p-6 md:p-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-6xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl rounded-3xl border border-slate-200/80 dark:border-slate-800/80 shadow-2xl overflow-hidden text-slate-900 dark:text-white my-auto flex flex-col max-h-[92vh]"
        >
          {/* Sticky Header */}
          <div className="sticky top-0 z-30 flex items-center justify-between p-5 sm:p-7 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80">
            <div className="flex items-center gap-4 truncate pr-4">
              <span className="px-3.5 py-1.5 rounded-xl text-xs font-black uppercase bg-indigo-600 text-white shrink-0 shadow-sm">
                {property.propertyType}
              </span>
              <div className="truncate">
                <h2 className="text-lg sm:text-2xl font-black tracking-tight truncate flex items-center gap-2.5">
                  {property.title}
                  {property.videoUrl && (
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 text-[10px] font-extrabold border border-indigo-200 dark:border-indigo-800 hidden sm:inline-flex items-center gap-1.5">
                      <Video className="w-3.5 h-3.5 text-indigo-500 animate-pulse" /> HD Video Tour
                    </span>
                  )}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 truncate mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  {property.location.address}, {property.location.city}, {property.location.state} {property.location.zip}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={() => onToggleCompare(property)}
                title="Compare"
                className={`p-2.5 rounded-xl border transition-colors ${
                  isCompared
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Scale className="w-4 h-4" />
              </button>

              <button
                onClick={() => onToggleSave(property)}
                title="Save to Favorites"
                className={`p-2.5 rounded-xl border transition-colors ${
                  isSaved
                    ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
              </button>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Property link copied to clipboard!');
                }}
                title="Share"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                onClick={onClose}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Scrollable Body Content - Generous Padding */}
          <div className="overflow-y-auto flex-1 p-6 sm:p-8 lg:p-10 space-y-10">
            {/* Featured Video Showcase Banner or Photo Gallery */}
            {property.videoUrl ? (
              <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl group">
                <video
                  src={property.videoUrl}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  controls
                  className="w-full h-full object-cover"
                />
                
                {/* Video Banner Floating Overlay */}
                <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-white backdrop-blur-md transition-colors border border-white/10"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-indigo-400" />}
                  </button>
                  <button
                    onClick={() => setLightboxIndex(0)}
                    className="px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-white font-extrabold text-xs backdrop-blur-md transition-colors border border-white/10 flex items-center gap-2"
                  >
                    <Maximize className="w-4 h-4" /> Photos ({property.images.length})
                  </button>
                </div>
              </div>
            ) : (
              /* Photo Gallery Grid */
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 rounded-3xl overflow-hidden max-h-[440px]">
                <div
                  onClick={() => setLightboxIndex(0)}
                  className="md:col-span-2 md:row-span-2 relative aspect-[16/10] md:aspect-auto cursor-pointer group overflow-hidden bg-slate-900"
                >
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs gap-2">
                    <Maximize2 className="w-5 h-5" /> Expand Photo Gallery
                  </div>
                </div>

                {property.images.slice(1, 5).map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setLightboxIndex(idx + 1)}
                    className="relative aspect-[16/10] cursor-pointer group overflow-hidden bg-slate-900"
                  >
                    <img
                      src={img}
                      alt={`${property.title} photo ${idx + 2}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {idx === 3 && property.images.length > 5 && (
                      <div className="absolute inset-0 bg-slate-950/70 flex items-center justify-center text-white font-black text-sm">
                        +{property.images.length - 5} More Photos
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Pricing & Key Stats Banner */}
            <div className="p-8 rounded-3xl bg-slate-900/90 dark:bg-slate-950/90 backdrop-blur-xl border border-slate-800 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-2xl">
              <div className="space-y-1">
                <span className="text-xs uppercase font-extrabold tracking-widest text-indigo-400">Asking Price</span>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-black tracking-tight">{formattedPrice}</span>
                  {property.originalPrice && property.originalPrice > property.price && (
                    <span className="text-base text-slate-400 line-through">
                      ${property.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-8 text-sm font-semibold text-slate-300 border-t md:border-t-0 md:border-l border-slate-800 pt-6 md:pt-0 md:pl-8">
                <div className="flex items-center gap-3">
                  <BedDouble className="w-6 h-6 text-indigo-400" />
                  <div>
                    <span className="block text-white font-extrabold">{property.specs.beds} Beds</span>
                    <span className="text-xs text-slate-400">{t.beds}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Bath className="w-6 h-6 text-indigo-400" />
                  <div>
                    <span className="block text-white font-extrabold">{property.specs.baths} Baths</span>
                    <span className="text-xs text-slate-400">{t.baths}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Maximize2 className="w-6 h-6 text-indigo-400" />
                  <div>
                    <span className="block text-white font-extrabold">{property.specs.sqft.toLocaleString()} sqft</span>
                    <span className="text-xs text-slate-400">${property.specs.pricePerSqft}/sqft</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Building className="w-6 h-6 text-indigo-400" />
                  <div>
                    <span className="block text-white font-extrabold">{property.specs.yearBuilt}</span>
                    <span className="text-xs text-slate-400">Year Built</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onOpenBookingModal(property)}
                className="w-full md:w-auto px-7 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all"
              >
                <Calendar className="w-4 h-4" />
                {t.bookTour}
              </button>
            </div>

            {/* Tab Navigation Menu */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto gap-3">
              {[
                { id: 'overview', label: 'Overview & Specs' },
                { id: 'video', label: 'Video & Photo Gallery' },
                { id: 'floorplans', label: 'Floor Plans' },
                { id: 'neighborhood', label: 'Neighborhood & Scores' },
                { id: 'mortgage', label: 'Mortgage Calculator' },
                { id: 'history', label: 'Price & Tax History' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-5 py-3.5 text-xs font-extrabold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.id === 'video' && <Video className="w-4 h-4 text-indigo-500 animate-pulse" />}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB 1: OVERVIEW & SPECS */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left Column */}
                <div className="lg:col-span-8 space-y-8">
                  <div className="space-y-3">
                    <h3 className="text-xl font-black">Property Overview</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                      {property.overview}
                    </p>
                  </div>

                  {/* Key Features */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-black">Highlight Features</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {property.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 text-xs font-semibold">
                          <CheckCircle2 className="w-4.5 h-4.5 text-indigo-500 shrink-0 mt-0.5" />
                          <span className="text-slate-800 dark:text-slate-200">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Specs Grid */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-black">Complete Property Specs</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                        <span className="block text-slate-400 font-medium">Property Status</span>
                        <span className="font-extrabold text-slate-900 dark:text-white text-sm">{property.specs.status}</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                        <span className="block text-slate-400 font-medium">HOA Monthly Fee</span>
                        <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                          {property.specs.hoaMonthly ? `$${property.specs.hoaMonthly}/mo` : 'No HOA'}
                        </span>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                        <span className="block text-slate-400 font-medium">Parking Spaces</span>
                        <span className="font-extrabold text-slate-900 dark:text-white text-sm">{property.specs.parkingSpaces} Vehicle Garage</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                        <span className="block text-slate-400 font-medium">Heating & Cooling</span>
                        <span className="font-extrabold text-slate-900 dark:text-white text-sm">{property.specs.heatingCooling}</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                        <span className="block text-slate-400 font-medium">Lot Size</span>
                        <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                          {property.specs.lotSizeSqft ? `${property.specs.lotSizeSqft.toLocaleString()} sq ft` : 'N/A'}
                        </span>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                        <span className="block text-slate-400 font-medium">MLS ID</span>
                        <span className="font-extrabold text-slate-900 dark:text-white text-sm">MLS-#{property.id.toUpperCase()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Agent Contact Card */}
                <div className="lg:col-span-4">
                  <div className="p-7 rounded-3xl bg-slate-900/90 text-white border border-slate-800 shadow-2xl space-y-6">
                    <span className="text-[11px] uppercase tracking-wider font-black text-indigo-400">Brook REAL ESTATE Partner</span>
                    <div className="flex items-center gap-4">
                      <img
                        src={property.agent.avatar}
                        alt={property.agent.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-indigo-500 shadow-md"
                      />
                      <div>
                        <h4 className="font-extrabold text-base">{property.agent.name}</h4>
                        <p className="text-xs text-slate-400">{property.agent.title}</p>
                        <div className="flex items-center gap-1 text-xs text-amber-400 mt-1 font-bold">
                          ⭐ {property.agent.rating} ({property.agent.reviewCount} Reviews)
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 text-xs font-semibold text-slate-300">
                      <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                        <Phone className="w-4 h-4 text-indigo-400" />
                        <span>{property.agent.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                        <Mail className="w-4 h-4 text-indigo-400" />
                        <span>{property.agent.email}</span>
                      </div>
                    </div>

                    {/* Inquiry Form */}
                    <form onSubmit={handleSendInquiry} className="space-y-4 pt-2">
                      <textarea
                        required
                        rows={3}
                        placeholder={`Hi ${property.agent.name}, I would like to inquire about ${property.title}...`}
                        value={agentInquiryMessage}
                        onChange={(e) => setAgentInquiryMessage(e.target.value)}
                        className="w-full bg-slate-800/90 border border-slate-700 rounded-2xl p-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                      <button
                        type="submit"
                        className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs transition-colors shadow-md"
                      >
                        Contact Agent
                      </button>
                      {inquirySent && (
                        <p className="text-xs text-emerald-400 font-bold text-center">
                          Message delivered! Agent will respond shortly.
                        </p>
                      )}
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: VIDEO & GALLERY */}
            {activeTab === 'video' && (
              <div className="space-y-8">
                <div className="space-y-1">
                  <h3 className="text-xl font-black flex items-center gap-2.5">
                    <Video className="w-6 h-6 text-indigo-500" /> Property Video Tour & Photo Gallery
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Cinematic video walkthrough and full resolution architectural photos</p>
                </div>

                {property.videoUrl && (
                  <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl">
                    <video
                      src={property.videoUrl}
                      controls
                      autoPlay
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 pt-4">
                  {property.images.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => setLightboxIndex(idx)}
                      className="aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer group relative bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
                    >
                      <img
                        src={img}
                        alt={`Gallery ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: FLOORPLANS */}
            {activeTab === 'floorplans' && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-black">2D Architectural Layout</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Explore level dimensions and spatial breakdowns</p>
                  </div>

                  <div className="flex gap-2.5">
                    {property.floorPlans.map((fp, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveFloorLevelIndex(idx)}
                        className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all ${
                          activeFloorLevelIndex === idx
                            ? 'bg-indigo-600 text-white shadow-md'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {fp.levelName} ({fp.sqft} sqft)
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-2xl">
                  <div className="md:col-span-7 bg-slate-900 p-8 rounded-2xl border border-slate-800 min-h-[320px] flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-4 right-4 px-3.5 py-1 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 text-[10px] font-bold uppercase tracking-wider">
                      Blueprint Layout
                    </div>

                    <div className="grid grid-cols-2 gap-4 my-auto">
                      {property.floorPlans[activeFloorLevelIndex]?.rooms.map((room, idx) => (
                        <div key={idx} className="p-5 rounded-2xl bg-slate-800/80 border border-indigo-500/30 hover:border-indigo-500 transition-colors">
                          <span className="text-xs font-extrabold text-indigo-400 block">{room.name}</span>
                          <span className="text-sm font-black text-white">{room.dimensions}</span>
                          <span className="block text-[10px] text-slate-400 mt-1">{room.sqft} sq ft area</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-5 space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Room Measurements</h4>
                    {property.floorPlans[activeFloorLevelIndex]?.rooms.map((room, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex justify-between items-center text-xs">
                        <div>
                          <span className="font-bold text-white block">{room.name}</span>
                          {room.description && <span className="text-[11px] text-slate-400">{room.description}</span>}
                        </div>
                        <span className="font-mono text-indigo-400 font-extrabold">{room.sqft} sqft</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: NEIGHBORHOOD */}
            {activeTab === 'neighborhood' && (
              <div className="space-y-8">
                <h3 className="text-xl font-black">Neighborhood Scores & Lifestyle</h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-5 text-center">
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="block text-2xl font-black text-indigo-600 dark:text-indigo-400">{property.neighborhood.walkability}/100</span>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Walkability</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="block text-2xl font-black text-indigo-500">{property.neighborhood.transit}/100</span>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Transit Score</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="block text-2xl font-black text-emerald-500">{property.neighborhood.schools}/10</span>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">School Rating</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="block text-2xl font-black text-cyan-500">{property.neighborhood.safety}/100</span>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Safety Rating</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <span className="block text-2xl font-black text-rose-500">{property.neighborhood.soundScore}/100</span>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Sound Score</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Nearby Points of Interest</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {property.neighborhood.highlights.map((item, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 text-xs font-semibold flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-indigo-500 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: MORTGAGE */}
            {activeTab === 'mortgage' && (
              <MortgageCalculatorWidget
                initialPrice={property.price}
                initialHoa={property.specs.hoaMonthly || 0}
              />
            )}

            {/* TAB 6: HISTORY */}
            {activeTab === 'history' && (
              <div className="space-y-6">
                <h3 className="text-xl font-black">Price & Tax History</h3>
                <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold uppercase">
                      <tr>
                        <th className="p-4">Date</th>
                        <th className="p-4">Event</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Change</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold">
                      {property.priceHistory.map((h, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-4">{h.date}</td>
                          <td className="p-4 font-bold text-indigo-600 dark:text-indigo-400">{h.event}</td>
                          <td className="p-4 font-extrabold">${h.price.toLocaleString()}</td>
                          <td className="p-4 text-slate-400">
                            {h.priceChangeAmount ? `$${h.priceChangeAmount.toLocaleString()}` : '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Lightbox Modal */}
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-2xl flex flex-col items-center justify-between p-6">
            <div className="w-full flex justify-between items-center text-white">
              <span className="text-xs font-bold">
                Photo {lightboxIndex + 1} of {property.images.length}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2.5 rounded-full bg-slate-800 text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="relative max-w-5xl max-h-[80vh] flex items-center justify-center my-auto">
              <img
                src={property.images[lightboxIndex]}
                alt={property.title}
                className="max-h-[80vh] max-w-full object-contain rounded-2xl shadow-2xl"
              />
              <button
                onClick={() =>
                  setLightboxIndex((prev) => (prev! - 1 + property.images.length) % property.images.length)
                }
                className="absolute left-4 p-3.5 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 border border-white/10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => setLightboxIndex((prev) => (prev! + 1) % property.images.length)}
                className="absolute right-4 p-3.5 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 border border-white/10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="flex gap-3 overflow-x-auto p-2">
              {property.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  onClick={() => setLightboxIndex(i)}
                  alt="thumb"
                  className={`w-16 h-12 object-cover rounded-xl cursor-pointer transition-all ${
                    i === lightboxIndex ? 'ring-2 ring-indigo-500 scale-105' : 'opacity-50'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </AnimatePresence>
  );
};
