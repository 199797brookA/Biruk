import React, { useState } from 'react';
import { Heart, Scale, Trash2, Calendar, MapPin, BedDouble, Bath, Maximize2, Tag, Edit3, ArrowRight, Check, X, Sparkles } from 'lucide-react';
import { Property, SavedItem } from '../types';

interface SavedAndCompareDashboardProps {
  viewMode: 'saved' | 'compare';
  savedItems: SavedItem[];
  comparedProperties: Property[];
  allProperties: Property[];
  onRemoveSaved: (propertyId: string) => void;
  onRemoveCompare: (propertyId: string) => void;
  onSelectProperty: (property: Property) => void;
  onBookTour: (property: Property) => void;
  onUpdateSavedNote: (propertyId: string, note: string, tag?: SavedItem['tag']) => void;
}

export const SavedAndCompareDashboard: React.FC<SavedAndCompareDashboardProps> = ({
  viewMode,
  savedItems,
  comparedProperties,
  allProperties,
  onRemoveSaved,
  onRemoveCompare,
  onSelectProperty,
  onBookTour,
  onUpdateSavedNote,
}) => {
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [tempNote, setTempNote] = useState<string>('');
  const [tempTag, setTempTag] = useState<SavedItem['tag']>(undefined);

  const savedPropertiesList = savedItems
    .map((item) => {
      const prop = allProperties.find((p) => p.id === item.propertyId);
      return prop ? { ...item, property: prop } : null;
    })
    .filter(Boolean) as (SavedItem & { property: Property })[];

  const handleStartEdit = (item: SavedItem) => {
    setEditingNoteId(item.propertyId);
    setTempNote(item.note || '');
    setTempTag(item.tag);
  };

  const handleSaveNote = (propertyId: string) => {
    onUpdateSavedNote(propertyId, tempNote, tempTag);
    setEditingNoteId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            {viewMode === 'saved' ? (
              <>
                <Heart className="w-7 h-7 text-rose-500 fill-rose-500" /> Saved Favorites Dashboard
              </>
            ) : (
              <>
                <Scale className="w-7 h-7 text-indigo-500" /> Property Comparison Matrix
              </>
            )}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {viewMode === 'saved'
              ? 'Organize your shortlisted homes with personal notes, custom tags, and tour planning.'
              : 'Evaluate specifications, pricing metrics, and amenities side-by-side.'}
          </p>
        </div>
      </div>

      {/* VIEW 1: SAVED PROPERTIES LIST */}
      {viewMode === 'saved' && (
        <>
          {savedPropertiesList.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="w-16 h-16 rounded-full bg-rose-500/10 text-rose-500 border border-rose-500/30 flex items-center justify-center mx-auto">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">No Saved Properties Yet</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Click the heart icon on any property card to save it to your personal dashboard.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedPropertiesList.map(({ property, note, tag }) => (
                <div
                  key={property.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Thumbnail Header */}
                    <div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-800">
                      <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
                      <button
                        onClick={() => onRemoveSaved(property.id)}
                        className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/70 hover:bg-rose-600 text-white transition-colors"
                        title="Remove from saved"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      {tag && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase bg-indigo-600 text-white shadow-md">
                          {tag}
                        </span>
                      )}
                    </div>

                    <div className="p-5 space-y-3">
                      <div>
                        <span className="text-2xl font-black text-slate-900 dark:text-white">
                          ${property.price.toLocaleString()}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{property.title}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                          {property.location.city}, {property.location.state}
                        </p>
                      </div>

                      {/* Personal Note Box */}
                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-1">
                        {editingNoteId === property.id ? (
                          <div className="space-y-2">
                            <textarea
                              rows={2}
                              value={tempNote}
                              onChange={(e) => setTempNote(e.target.value)}
                              placeholder="Add personal note (e.g. Needs kitchen update...)"
                              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs text-slate-900 dark:text-white"
                            />
                            <div className="flex gap-2">
                              <select
                                value={tempTag || ''}
                                onChange={(e) => setTempTag((e.target.value as any) || undefined)}
                                className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs p-1"
                              >
                                <option value="">No Tag</option>
                                <option value="Must See">Must See</option>
                                <option value="Dream Home">Dream Home</option>
                                <option value="Investment">Investment</option>
                                <option value="Backup">Backup</option>
                              </select>
                              <button
                                onClick={() => handleSaveNote(property.id)}
                                className="px-3 py-1 bg-indigo-600 text-white font-bold text-xs rounded-lg"
                              >
                                Save
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-[10px] font-bold uppercase text-slate-400 block">Personal Note</span>
                              <p className="text-xs text-slate-700 dark:text-slate-300 italic">
                                {note || 'No notes added yet.'}
                              </p>
                            </div>
                            <button
                              onClick={() => handleStartEdit({ propertyId: property.id, savedAt: '', note, tag })}
                              className="text-indigo-500 hover:text-indigo-400 p-1"
                              title="Edit note"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                    <button
                      onClick={() => onSelectProperty(property)}
                      className="flex-1 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white hover:bg-slate-200"
                    >
                      View Showcase
                    </button>
                    <button
                      onClick={() => onBookTour(property)}
                      className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center gap-1 shadow-sm hover:bg-indigo-700"
                    >
                      <Calendar className="w-3.5 h-3.5" /> Tour
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* VIEW 2: SIDE-BY-SIDE COMPARISON MATRIX */}
      {viewMode === 'compare' && (
        <>
          {comparedProperties.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="w-16 h-16 rounded-full bg-indigo-500/10 text-indigo-500 border border-indigo-500/30 flex items-center justify-center mx-auto">
                <Scale className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">No Properties Added to Comparison</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Click the scale comparison icon on up to 4 property cards to analyze their metrics side-by-side.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                    <th className="p-4 w-48 font-extrabold text-xs uppercase text-slate-400">Attribute</th>
                    {comparedProperties.map((p) => (
                      <th key={p.id} className="p-4 min-w-[260px] align-top">
                        <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-3 bg-slate-800">
                          <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                          <button
                            onClick={() => onRemoveCompare(p.id)}
                            className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-950/80 text-white hover:bg-rose-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white line-clamp-1">{p.title}</h4>
                        <span className="text-lg font-black text-indigo-600 dark:text-indigo-400 block">${p.price.toLocaleString()}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs font-semibold">
                  <tr>
                    <td className="p-4 font-bold text-slate-400">Property Type</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="p-4 text-slate-900 dark:text-white">{p.propertyType}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-400">Price / SqFt</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="p-4 text-slate-900 dark:text-white font-extrabold">${p.specs.pricePerSqft}/sqft</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-400">Bedrooms / Baths</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="p-4 text-slate-900 dark:text-white">{p.specs.beds} Beds • {p.specs.baths} Baths</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-400">Living Area (SqFt)</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="p-4 text-slate-900 dark:text-white">{p.specs.sqft.toLocaleString()} sq ft</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-400">Year Built</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="p-4 text-slate-900 dark:text-white">{p.specs.yearBuilt}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-400">Monthly HOA Fee</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="p-4 text-slate-900 dark:text-white">{p.specs.hoaMonthly ? `$${p.specs.hoaMonthly}` : 'None'}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-400">Walkability Score</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="p-4 text-indigo-600 dark:text-indigo-400 font-extrabold">{p.neighborhood.walkability}/100</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-400">School District Rating</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="p-4 text-emerald-500 font-extrabold">{p.neighborhood.schools}/10</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-400">Key Amenities</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="p-4">
                        <div className="flex flex-wrap gap-1">
                          {p.amenities.map((a) => (
                            <span key={a} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px]">
                              {a}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-400">Action</td>
                    {comparedProperties.map((p) => (
                      <td key={p.id} className="p-4">
                        <button
                          onClick={() => onSelectProperty(p)}
                          className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-sm"
                        >
                          View Listing
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
};
