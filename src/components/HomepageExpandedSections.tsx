import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShieldCheck, Award, TrendingUp, Building2, Users, ChevronDown, CheckCircle2, ArrowRight, Star, Mail, Phone, ExternalLink } from 'lucide-react';
import { Property } from '../types';
import { SupportedLanguage } from '../i18n/translations';

interface HomepageExpandedSectionsProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  onOpenValuerModal: () => void;
  onBookTour: (property: Property) => void;
  currentLang?: SupportedLanguage;
}

export const HomepageExpandedSections: React.FC<HomepageExpandedSectionsProps> = ({
  properties,
  onSelectProperty,
  onOpenValuerModal,
  onBookTour,
  currentLang = 'en',
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activeCollectionTab, setActiveCollectionTab] = useState<'waterfront' | 'penthouses' | 'smart' | 'villas'>('waterfront');

  const filteredCollection = properties.filter((p) => {
    if (activeCollectionTab === 'waterfront') return p.amenities.includes('Waterfront') || p.overview.includes('water');
    if (activeCollectionTab === 'penthouses') return p.propertyType === 'Penthouse' || p.title.includes('Penthouse');
    if (activeCollectionTab === 'smart') return p.amenities.includes('Smart Home') || p.overview.includes('smart');
    return p.propertyType === 'Luxury Villa' || p.title.includes('Villa');
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmailInput('');
      }, 4000);
    }
  };

  const faqs = [
    {
      q: 'How accurate is the Brook AI Property Valuation algorithm?',
      a: 'Our AI valuation engine processes real-time county assessor records, comparable localized sales, architectural feature density, and macro interest rate shifts to deliver precision valuation reports with 98.6% historical accuracy.',
    },
    {
      q: 'Do you facilitate international high-net-worth acquisitions and tax structuring?',
      a: 'Yes. Brook REAL ESTATE maintains dedicated legal and private banking advisories across 120 countries to streamline cross-border wire transfers, offshore entity structuring, and luxury estate acquisitions.',
    },
    {
      q: 'Can I request private off-market listings not published publicly?',
      a: 'Absolutely. Over 35% of our portfolio consists of confidential off-market estates. Contact our private agent desk to request exclusive access code keys.',
    },
    {
      q: 'What is included in the 360° 4K HD Virtual Tour service?',
      a: 'Every listing features high-frame-rate Matterport 3D spatial scans, drone aerial telemetry, and live guided video walkthroughs with property specialists.',
    },
  ];

  const agents = [
    {
      name: 'Victoria Vance',
      title: 'Managing Director, Coastal Estates',
      phone: '+1 (415) 890-3421',
      email: 'victoria.v@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
      rating: 4.98,
      salesVolume: '$420M+',
    },
    {
      name: 'Alexander Sterling',
      title: 'Head of Sky Penthouses',
      phone: '+1 (310) 554-9912',
      email: 'alexander.s@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
      rating: 4.96,
      salesVolume: '$610M+',
    },
    {
      name: 'Elena Rostova',
      title: 'VP of International Ultra-Luxury',
      phone: '+1 (305) 991-8843',
      email: 'elena.r@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
      rating: 5.0,
      salesVolume: '$850M+',
    },
  ];

  const testimonials = [
    {
      quote: "Brook REAL ESTATE acquired our Bel-Air sky villa within 72 hours off-market. Their AI investment score accurately predicted our 18% annual yield.",
      client: "Julian & Marcus Thorne",
      role: "Venture Partners, SF",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
      estate: "Bel-Air Sky Villa ($24.5M)",
    },
    {
      quote: "The 3D virtual tour telemetry and instant mortgage ROI calculator allowed us to deploy $35M seamlessly from Geneva without leaving Switzerland.",
      client: "Sophia Dupont",
      role: "Private Investor, Geneva",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=300",
      estate: "Miami Coastal Mansion ($18.9M)",
    },
  ];

  return (
    <div className="space-y-24 py-16 bg-slate-950 text-white border-t border-slate-900">
      {/* 1. Trust & Sales Volume Banner */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="p-10 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/90 to-slate-900 border border-indigo-500/30 shadow-2xl space-y-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
            <div className="space-y-1 pt-4 sm:pt-0">
              <span className="text-4xl sm:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white to-purple-300">
                $18B+
              </span>
              <p className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Sales Volume</p>
            </div>
            <div className="space-y-1 pt-4 sm:pt-0">
              <span className="text-4xl sm:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white to-purple-300">
                50,000+
              </span>
              <p className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Luxury Estates</p>
            </div>
            <div className="space-y-1 pt-4 sm:pt-0">
              <span className="text-4xl sm:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white to-purple-300">
                120
              </span>
              <p className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Countries Represented</p>
            </div>
            <div className="space-y-1 pt-4 sm:pt-0">
              <span className="text-4xl sm:text-5xl font-black text-emerald-400">
                98.8%
              </span>
              <p className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Client Satisfaction</p>
            </div>
          </div>

          {/* Press Badges */}
          <div className="pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-8 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <span>Featured In:</span>
            <span className="hover:text-white transition-colors cursor-pointer font-black text-slate-300">FORBES LUXURY</span>
            <span className="hover:text-white transition-colors cursor-pointer font-black text-slate-300">BLOOMBERG REAL ESTATE</span>
            <span className="hover:text-white transition-colors cursor-pointer font-black text-slate-300">CNBC PRIVATE PROPERTY</span>
            <span className="hover:text-white transition-colors cursor-pointer font-black text-slate-300">WALL STREET JOURNAL</span>
            <span className="hover:text-white transition-colors cursor-pointer font-black text-slate-300">FINANCIAL TIMES</span>
          </div>
        </div>
      </section>

      {/* 2. Exclusive Curated Collections Tabbed Wall */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" /> Handpicked Portfolios
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">Exclusive Collections</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-900 rounded-2xl border border-slate-800">
            {(['waterfront', 'penthouses', 'smart', 'villas'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveCollectionTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold capitalize transition-all ${
                  activeCollectionTab === tab
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab === 'waterfront' ? '🌊 Waterfront' : tab === 'penthouses' ? '🏙️ Penthouses' : tab === 'smart' ? '🤖 Smart Homes' : '🏰 Luxury Villas'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(filteredCollection.length > 0 ? filteredCollection : properties).slice(0, 3).map((prop) => (
            <motion.div
              key={prop.id}
              whileHover={{ y: -6 }}
              onClick={() => onSelectProperty(prop)}
              className="group relative rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl cursor-pointer"
            >
              <div className="aspect-[16/11] overflow-hidden relative">
                <img
                  src={prop.images[0]}
                  alt={prop.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-xl bg-indigo-600/90 text-white text-[10px] font-black uppercase tracking-wider backdrop-blur-md">
                  ${(prop.price / 1000000).toFixed(2)}M
                </span>
              </div>
              <div className="p-6 space-y-2">
                <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors truncate">
                  {prop.title}
                </h3>
                <p className="text-xs text-slate-400 truncate">{prop.location.city}, {prop.location.state}</p>
                <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs text-slate-300 font-semibold">
                  <span>{prop.specs.beds} Beds • {prop.specs.baths} Baths</span>
                  <span className="text-indigo-400 font-bold flex items-center gap-1">
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. AI Suite Banner & Valuer Engine */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="p-10 rounded-3xl bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 border border-indigo-500/40 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-8 relative overflow-hidden">
          <div className="space-y-4 max-w-xl relative z-10">
            <span className="px-3.5 py-1.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-xs font-black uppercase tracking-widest inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" /> Gemini AI Real Estate Suite
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight">
              Instant AI Property Valuation & 5-Year Capitalization Forecast
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Input any address globally to receive an instant machine-learned appraisal, rental yield breakdown, and architectural ROI score.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 35px rgba(99, 102, 241, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenValuerModal}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black text-sm flex items-center justify-center gap-3 shadow-2xl border border-indigo-400/40 shrink-0 z-10"
          >
            <Sparkles className="w-5 h-5" /> Launch AI Valuer Engine
          </motion.button>
        </div>
      </section>

      {/* 4. Meet Our Top Luxury Agents */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-indigo-400">Private Client Advisory</span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">Meet Our Top Luxury Agents</h2>
          <p className="text-slate-400 text-sm">Dedicated ultra-luxury specialists with over $1.8 Billion in combined career transactions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {agents.map((ag, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-5 shadow-xl"
            >
              <img src={ag.avatar} alt={ag.name} className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-indigo-500/40 shadow-lg" />
              <div className="space-y-1">
                <h3 className="text-lg font-black text-white">{ag.name}</h3>
                <p className="text-xs text-indigo-400 font-bold">{ag.title}</p>
                <div className="flex items-center justify-center gap-1 text-amber-400 text-xs font-black pt-1">
                  <Star className="w-4 h-4 fill-amber-400" /> {ag.rating} / 5.0 • {ag.salesVolume} Sales
                </div>
              </div>
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-center gap-3 text-xs">
                <a href={`tel:${ag.phone}`} className="p-2.5 rounded-xl bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white transition-colors" title="Call Agent">
                  <Phone className="w-4 h-4" />
                </a>
                <a href={`mailto:${ag.email}`} className="p-2.5 rounded-xl bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white transition-colors" title="Email Agent">
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. UHNW Testimonials */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-indigo-400">Client Success Stories</span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">Trusted by World Business Leaders</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6 shadow-xl relative">
              <p className="text-slate-200 text-sm leading-relaxed italic">"{t.quote}"</p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <div className="flex items-center gap-3">
                  <img src={t.image} alt={t.client} className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/50" />
                  <div>
                    <h4 className="text-sm font-black text-white">{t.client}</h4>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/30">
                  {t.estate}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-indigo-400">Knowledge Base</span>
          <h2 className="text-3xl font-black text-white">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden text-left"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full p-5 flex items-center justify-between text-left font-extrabold text-sm text-white hover:text-indigo-400 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-indigo-400 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {activeFaq === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Newsletter Subscription Card */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="p-10 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 border border-indigo-500/40 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3 relative z-10">
            <span className="text-xs font-black uppercase tracking-widest text-indigo-400">Private Intelligence Dispatch</span>
            <h2 className="text-3xl font-black text-white">Subscribe to Private Off-Market Releases</h2>
            <p className="text-slate-300 text-sm">Get early confidential notifications on ultra-luxury estates before public MLS release.</p>
          </div>

          <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex gap-3 relative z-10">
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Enter your VIP email address..."
              required
              className="flex-1 bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs transition-all shadow-lg shadow-indigo-600/30"
            >
              Subscribe
            </button>
          </form>

          {subscribed && (
            <div className="text-emerald-400 text-xs font-bold flex items-center justify-center gap-2 pt-2">
              <CheckCircle2 className="w-4 h-4" /> Welcome to the private Brook REAL ESTATE dispatch list.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
