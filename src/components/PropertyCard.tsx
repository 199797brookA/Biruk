import React, { useState } from 'react';
import { Heart, Scale, ChevronLeft, ChevronRight, BedDouble, Bath, Maximize2, MapPin, Calendar, Video, Play, Volume2, VolumeX, Share2, Sparkles, Calculator, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Property } from '../types';
import { SupportedLanguage, TRANSLATIONS } from '../i18n/translations';

interface PropertyCardProps {
  property: Property;
  isSaved: boolean;
  isCompared: boolean;
  onToggleSave: (property: Property) => void;
  onToggleCompare: (property: Property) => void;
  onSelectProperty: (property: Property) => void;
  onBookTour: (property: Property) => void;
  currentLang?: SupportedLanguage;
  layoutMode?: 'vertical' | 'horizontal';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  isSaved,
  isCompared,
  onToggleSave,
  onToggleCompare,
  onSelectProperty,
  onBookTour,
  currentLang = 'en',
  layoutMode = 'vertical',
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlayingVideo) setIsPlayingVideo(false);
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlayingVideo) setIsPlayingVideo(false);
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const formattedPrice = property.listingType === 'rent'
    ? `$${property.price.toLocaleString()}/mo`
    : `$${property.price.toLocaleString()}`;

  const priceDropAmount = property.originalPrice && property.originalPrice > property.price
    ? property.originalPrice - property.price
    : null;

  const estimatedMonthly = property.listingType === 'rent'
    ? property.price
    : Math.round((property.price * 0.8 * 0.068) / 12 + 1200);

  return (
    <motion.div 
      whileHover={{ y: -6, scale: 1.005 }}
      transition={{ duration: 0.3 }}
      onClick={() => onSelectProperty(property)}
      className={`group relative bg-white/95 dark:bg-slate-900/90 backdrop-blur-xl rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-md hover:shadow-2xl hover:border-indigo-500/50 transition-all duration-300 overflow-hidden flex cursor-pointer ${
        layoutMode === 'horizontal' ? 'flex-col sm:flex-row' : 'flex-col'
      }`}
    >
      {/* Property Media Container */}
      <div className={`relative overflow-hidden bg-slate-100 dark:bg-slate-800 ${
        layoutMode === 'horizontal' ? 'sm:w-5/12 sm:max-w-[340px] aspect-[16/11] shrink-0' : 'aspect-[16/10] w-full'
      }`}>
        {isPlayingVideo && property.videoUrl ? (
          <div className="relative w-full h-full bg-slate-950">
            <video
              src={property.videoUrl}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              controls
              className="w-full h-full object-cover"
            />
            {/* Video Controls Overlay */}
            <div className="absolute top-3 right-3 flex items-center gap-2 z-20">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMuted(!isMuted);
                }}
                className="p-2 rounded-xl bg-slate-900/90 text-white hover:bg-slate-900 backdrop-blur-md border border-white/10"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-indigo-400" />}
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPlayingVideo(false);
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-900/90 text-white text-xs font-bold hover:bg-slate-900 backdrop-blur-md border border-white/10"
              >
                {t.closeVideo}
              </button>
            </div>
          </div>
        ) : (
          <img
            src={property.images[currentImageIndex] || property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
          />
        )}

        {/* Subtle Shadow Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30 pointer-events-none" />

        {/* Top Badges Left */}
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2 z-10">
          <span className="px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider bg-purple-600/90 text-white shadow-md backdrop-blur-md border border-purple-400/30 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-purple-200 animate-pulse" /> AI Match 96%
          </span>

          {property.badges.map((badge) => (
            <span
              key={badge}
              className={`px-3 py-1 rounded-xl text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md backdrop-blur-md ${
                badge === 'Featured'
                  ? 'bg-slate-900/90 text-amber-400 border border-amber-500/40'
                  : badge === 'Price Drop'
                  ? 'bg-indigo-600 text-white'
                  : badge === 'New'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-indigo-600 text-white'
              }`}
            >
              {badge === 'Price Drop' && priceDropAmount
                ? `-$${(priceDropAmount / 1000).toFixed(0)}k Drop`
                : badge}
            </span>
          ))}

          {property.videoUrl && !isPlayingVideo && (
            <span className="px-3 py-1 rounded-xl text-[10px] font-extrabold uppercase tracking-wider bg-indigo-600/90 text-white shadow-md backdrop-blur-md flex items-center gap-1.5 border border-indigo-400/30">
              <Video className="w-3.5 h-3.5 text-white animate-pulse" /> HD Tour
            </span>
          )}
        </div>

        {/* Top Right Actions (Save, Compare & Share) */}
        <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 z-10">
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            onClick={handleShare}
            title="Share property link"
            className="p-2 rounded-xl backdrop-blur-md bg-slate-900/60 hover:bg-slate-900 text-slate-300 hover:text-white border border-white/20 transition-all"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(property);
            }}
            title={isCompared ? 'Remove from comparison' : 'Add to comparison'}
            className={`p-2 rounded-xl backdrop-blur-md transition-all ${
              isCompared
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-900/60 hover:bg-slate-900 text-slate-300 hover:text-white border border-white/20'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(property);
            }}
            title={isSaved ? 'Saved in favorites' : 'Save to favorites'}
            className={`p-2 rounded-xl backdrop-blur-md transition-all ${
              isSaved
                ? 'bg-rose-600 text-white shadow-md'
                : 'bg-slate-900/60 hover:bg-slate-900 text-slate-300 hover:text-white border border-white/20'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
          </motion.button>
        </div>

        {/* Quick Play Video Center Button */}
        {property.videoUrl && !isPlayingVideo && (
          <motion.button
            whileHover={{ scale: 1.25 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              setIsPlayingVideo(true);
            }}
            className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-slate-900/80 hover:bg-indigo-600 text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-2xl backdrop-blur-md z-10 border border-white/20"
            title={t.playVideoTour}
          >
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </motion.button>
        )}

        {/* Image Carousel Arrows */}
        {property.images.length > 1 && !isPlayingVideo && (
          <>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevImage}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white opacity-0 group-hover:opacity-100 transition-opacity z-10"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white opacity-0 group-hover:opacity-100 transition-opacity z-10"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </>
        )}

        {/* Bottom Image Dots */}
        {property.images.length > 1 && !isPlayingVideo && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
            {property.images.map((_, idx) => (
              <span
                key={idx}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentImageIndex ? 'w-5 bg-indigo-500' : 'bg-white/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Property Details Content */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          {/* Price & Price/SqFt & Est Monthly */}
          <div className="space-y-1">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  {formattedPrice}
                </span>
                {property.originalPrice && property.originalPrice > property.price && (
                  <span className="ml-2 text-xs text-slate-400 line-through font-medium">
                    ${property.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/80 px-2.5 py-1 rounded-lg border border-indigo-200 dark:border-indigo-900/50">
                ${property.specs.pricePerSqft}/sq ft
              </span>
            </div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="capitalize">{property.propertyType} for {property.listingType}</span>
              <span className="flex items-center gap-1 text-slate-400"><Calculator className="w-3 h-3 text-indigo-400" /> ~${estimatedMonthly.toLocaleString()}/mo</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {property.title}
          </h3>

          {/* Address */}
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-indigo-500 shrink-0" />
            <span className="truncate">{property.location.address}, {property.location.city}, {property.location.state}</span>
          </p>

          {/* Specs Grid */}
          <div className="grid grid-cols-3 gap-3 py-3.5 border-y border-slate-100 dark:border-slate-800/80 text-xs font-bold text-slate-700 dark:text-slate-300">
            <div className="flex items-center gap-2">
              <BedDouble className="w-4 h-4 text-indigo-500 shrink-0" />
              <span>{property.specs.beds} {t.beds}</span>
            </div>
            <div className="flex items-center gap-2">
              <Bath className="w-4 h-4 text-indigo-500 shrink-0" />
              <span>{property.specs.baths} {t.baths}</span>
            </div>
            <div className="flex items-center gap-2">
              <Maximize2 className="w-4 h-4 text-indigo-500 shrink-0" />
              <span>{property.specs.sqft.toLocaleString()} {t.sqft}</span>
            </div>
          </div>
        </div>

        {/* Bottom Card Actions */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <img
              src={property.agent.avatar}
              alt={property.agent.name}
              className="w-8 h-8 rounded-full object-cover border-2 border-indigo-500/40"
            />
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate max-w-[110px]">
              {property.agent.name}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.06, boxShadow: "0 10px 20px -5px rgba(99, 102, 241, 0.4)" }}
            whileTap={{ scale: 0.94 }}
            onClick={(e) => {
              e.stopPropagation();
              onBookTour(property);
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-extrabold transition-all flex items-center gap-2 shadow-md shadow-indigo-600/20"
          >
            <Calendar className="w-4 h-4" />
            {t.bookTour}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
