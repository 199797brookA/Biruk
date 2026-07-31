import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, ShieldCheck, DollarSign, Eye, Heart, Sparkles, Calendar, UserCheck, ArrowUpRight, Award, Zap } from 'lucide-react';
import { Property, SavedItem } from '../types';

interface AnalyticsDashboardProps {
  savedItems: SavedItem[];
  allProperties: Property[];
  onSelectProperty: (property: Property) => void;
  onBookTour: (property: Property) => void;
}

const MARKET_TREND_DATA = [
  { month: 'Jan', BelAir: 22.4, Miami: 18.2, SF: 20.5 },
  { month: 'Feb', BelAir: 23.1, Miami: 18.9, SF: 21.0 },
  { month: 'Mar', BelAir: 23.8, Miami: 19.5, SF: 21.8 },
  { month: 'Apr', BelAir: 24.2, Miami: 20.1, SF: 22.4 },
  { month: 'May', BelAir: 24.9, Miami: 21.0, SF: 23.0 },
  { month: 'Jun', BelAir: 25.6, Miami: 21.8, SF: 23.8 },
];

const PORTFOLIO_ALLOCATION = [
  { name: 'Bel-Air Sky Villas', value: 45, color: '#6366f1' },
  { name: 'Miami Coastal Estates', value: 30, color: '#a855f7' },
  { name: 'SF Skyline Penthouses', value: 25, color: '#10b981' },
];

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  savedItems,
  allProperties,
  onSelectProperty,
  onBookTour,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'portfolio' | 'insights' | 'appointments'>('overview');

  const totalPortfolioValue = 48500000;
  const totalGain = 4850000;

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-10 space-y-10 text-slate-900 dark:text-white">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 border border-indigo-500/30 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" /> Institutional Portfolio Telemetry
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Luxury Private Analytics</h1>
          <p className="text-slate-300 text-sm max-w-xl">
            Real-time capitalization forecasts, yield performance, and AI-driven market intelligence across your saved and watched estates.
          </p>
        </div>

        {/* Action Tabs */}
        <div className="flex items-center gap-2 p-1.5 bg-slate-900/90 rounded-2xl border border-slate-800 z-10">
          {(['overview', 'portfolio', 'insights', 'appointments'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-black capitalize transition-all ${
                activeTab === tab
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          whileHover={{ y: -4 }}
          className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-3"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
            <span>Watchlist Value</span>
            <DollarSign className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">
            ${(totalPortfolioValue / 1000000).toFixed(1)}M
          </div>
          <p className="text-xs font-bold text-emerald-500 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +11.2% YTD Appreciation
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-3"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
            <span>Property Views</span>
            <Eye className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">1,482</div>
          <p className="text-xs font-bold text-indigo-400 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5" /> +24% activity this week
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-3"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
            <span>Saved Estates</span>
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">{savedItems.length}</div>
          <p className="text-xs font-semibold text-slate-400">Targeting coastal prime zip codes</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-3"
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
            <span>AI Precision Index</span>
            <Award className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-3xl font-black text-emerald-500">98.8%</div>
          <p className="text-xs font-semibold text-slate-400">Institutional valuation confidence</p>
        </motion.div>
      </div>

      {/* Main Charts & Telemetry Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column Chart */}
        <div className="lg:col-span-8 space-y-8">
          <div className="p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-500" /> Luxury Appreciation Trends ($M)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Comparative market valuation across prime districts</p>
              </div>
              <span className="text-xs font-extrabold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/30">
                2026 Live Telemetry
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MARKET_TREND_DATA}>
                  <defs>
                    <linearGradient id="colorBelAir" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorMiami" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '1rem', color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="BelAir" stroke="#6366f1" fillOpacity={1} fill="url(#colorBelAir)" strokeWidth={3} />
                  <Area type="monotone" dataKey="Miami" stroke="#a855f7" fillOpacity={1} fill="url(#colorMiami)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Insights Cards */}
          <div className="space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-500" /> AI Market Telemetry & Buying Signals
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/60 to-slate-900 border border-indigo-500/30 text-white space-y-2">
                <span className="text-[10px] font-black uppercase text-indigo-300 bg-indigo-500/20 px-2.5 py-0.5 rounded-md">
                  High Yield Signal
                </span>
                <h4 className="text-sm font-bold">Miami Beach Coastal Mansions (+14.2% Cap Rate)</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Institutional capital influx is driving 14.2% annual rent appreciation in ultra-prime waterfront zones.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/60 to-slate-900 border border-purple-500/30 text-white space-y-2">
                <span className="text-[10px] font-black uppercase text-purple-300 bg-purple-500/20 px-2.5 py-0.5 rounded-md">
                  Private Off-Market Opportunity
                </span>
                <h4 className="text-sm font-bold">Bel-Air Sky Villa ($24.5M)</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Target asset is valued 6.8% under localized architectural benchmark. Recommended instant viewing.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column Portfolio Pie & Favorite Agents */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
            <h3 className="text-sm font-black text-slate-900 dark:text-white">Portfolio Asset Allocation</h3>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={PORTFOLIO_ALLOCATION}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {PORTFOLIO_ALLOCATION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '0.75rem', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {PORTFOLIO_ALLOCATION.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    {item.name}
                  </span>
                  <span className="text-slate-900 dark:text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Estates Preview */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center justify-between">
              <span>Top Recommended Homes</span>
              <Sparkles className="w-4 h-4 text-indigo-500" />
            </h3>

            <div className="space-y-3">
              {allProperties.slice(0, 3).map((prop) => (
                <div
                  key={prop.id}
                  onClick={() => onSelectProperty(prop)}
                  className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <img src={prop.images[0]} alt={prop.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold truncate text-slate-900 dark:text-white">{prop.title}</h4>
                    <p className="text-[11px] font-black text-indigo-600 dark:text-indigo-400">${(prop.price / 1000000).toFixed(2)}M</p>
                    <p className="text-[10px] text-slate-400">{prop.specs.beds} Beds • {prop.specs.sqft} sqft</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
