import React, { useState } from 'react';
import { X, PlusCircle, CheckCircle2, Upload, Building2 } from 'lucide-react';

interface ListPropertyModalProps {
  onClose: () => void;
}

export const ListPropertyModal: React.FC<ListPropertyModalProps> = ({ onClose }) => {
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [title, setTitle] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [price, setPrice] = useState<string>('');
  const [beds, setBeds] = useState<string>('3');
  const [baths, setBaths] = useState<string>('2.5');
  const [sqft, setSqft] = useState<string>('2200');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden text-slate-900 dark:text-white">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-600 text-white font-bold shadow-sm">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold tracking-tight">List Your Property on EstateFlow</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Reach thousands of qualified buyers & renters</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Listing Headline / Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Modern Sunset Blvd Villa"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm font-semibold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Full Property Address *</label>
              <input
                type="text"
                required
                placeholder="Street, City, State, ZIP"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm font-semibold text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Asking Price ($) *</label>
                <input
                  type="number"
                  required
                  placeholder="1250000"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs font-bold text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Living Area (SqFt) *</label>
                <input
                  type="number"
                  required
                  value={sqft}
                  onChange={(e) => setSqft(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs font-bold text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Beds</label>
                <input
                  type="text"
                  value={beds}
                  onChange={(e) => setBeds(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs font-bold text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Baths</label>
                <input
                  type="text"
                  value={baths}
                  onChange={(e) => setBaths(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs font-bold text-slate-900 dark:text-white"
                />
              </div>
            </div>

            {/* Upload Photos Placeholder Dropzone */}
            <div className="p-4 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-center space-y-1">
              <Upload className="w-6 h-6 text-indigo-500 mx-auto" />
              <span className="block text-xs font-bold text-slate-700 dark:text-slate-300">Drag & Drop Property Imagery</span>
              <span className="text-[10px] text-slate-400">JPG, PNG up to 25MB</span>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-sm"
              >
                Submit Property For Listing Review &rarr;
              </button>
            </div>
          </form>
        ) : (
          <div className="p-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
            <h4 className="text-xl font-black">Listing Request Submitted!</h4>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              Our Senior Brokerage Team will review your property photos and market pricing within 24 hours.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-sm"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
