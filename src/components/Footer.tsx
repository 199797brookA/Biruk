import React from 'react';
import { Building2, Sparkles, Video } from 'lucide-react';
import { SupportedLanguage, TRANSLATIONS } from '../i18n/translations';

interface FooterProps {
  currentLang?: SupportedLanguage;
}

export const Footer: React.FC<FooterProps> = ({ currentLang = 'en' }) => {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl text-slate-900 dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-700 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 font-black">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tight">
                Brook <span className="text-indigo-600 dark:text-indigo-400 uppercase font-extrabold text-sm tracking-wider">REAL ESTATE</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              Connecting buyers, sellers, and renters to luxury real estate with high-definition video walkthroughs and full-screen property discovery.
            </p>
          </div>

          {/* Key Markets */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Featured Cities</h4>
            <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-400 font-bold">
              <li><a href="#" className="hover:text-indigo-500 transition-colors">San Francisco, CA</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Miami & Coral Gables, FL</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Austin & Westlake, TX</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">New York & Brooklyn, NY</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Seattle & Bellevue, WA</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Los Angeles & Malibu, CA</a></li>
            </ul>
          </div>

          {/* PropTech Solutions */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Brook Estate Features</h4>
            <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-400 font-bold">
              <li><a href="#" className="hover:text-indigo-500 transition-colors flex items-center gap-2"><Video className="w-4 h-4 text-indigo-500 animate-pulse" /> HD Video Tours</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors flex items-center gap-2"><Sparkles className="w-4 h-4 text-indigo-500" /> AI Instant Home Valuer</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Interactive Mortgage Calculator</a></li>
              <li><a href="#" className="hover:text-indigo-500 transition-colors">Side-by-Side Property Comparison</a></li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Luxury Estate VIP Alerts</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">Get notified of off-market listings and video tours first.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to Brook REAL ESTATE VIP Alerts!'); }} className="space-y-3">
              <input
                type="email"
                required
                placeholder="Enter email address"
                className="w-full bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-md shadow-indigo-600/20 transition-all"
              >
                Join VIP Access
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 font-medium">
          <span>&copy; 2026 Brook REAL ESTATE. All rights reserved. Equal Housing Opportunity.</span>
          <div className="flex items-center gap-6 font-bold">
            <a href="#" className="hover:text-indigo-500">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-500">Terms of Service</a>
            <a href="#" className="hover:text-indigo-500">MLS Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
