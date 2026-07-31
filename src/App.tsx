import React, { useState, useEffect, useMemo } from 'react';
import { MOCK_PROPERTIES } from './data/mockProperties';
import { Property, SearchFilters, SavedItem } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DualViewBrowser } from './components/DualViewBrowser';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { TourBookingModal } from './components/TourBookingModal';
import { AIValuerModal } from './components/AIValuerModal';
import { ListPropertyModal } from './components/ListPropertyModal';
import { AdvancedFilterModal } from './components/AdvancedFilterModal';
import { SavedAndCompareDashboard } from './components/SavedAndCompareDashboard';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { HomepageExpandedSections } from './components/HomepageExpandedSections';
import { AIChatDrawer } from './components/AIChatDrawer';
import { Footer } from './components/Footer';
import { BackgroundMedia } from './components/BackgroundMedia';
import { SupportedLanguage } from './i18n/translations';

export default function App() {
  // Navigation & View Tabs
  const [activeTab, setActiveTab] = useState<'explore' | 'saved' | 'compare' | 'valuer' | 'analytics'>('explore');

  // Multi-Language State with localStorage persistence
  const [currentLang, setCurrentLang] = useState<SupportedLanguage>(() => {
    const stored = localStorage.getItem('estateflow_lang');
    return (stored as SupportedLanguage) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('estateflow_lang', currentLang);
  }, [currentLang]);

  // Dark Mode State (Enabled by Default)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const stored = localStorage.getItem('estateflow_dark');
    return stored ? JSON.parse(stored) : true;
  });

  useEffect(() => {
    localStorage.setItem('estateflow_dark', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Saved Properties State with localStorage persistence
  const [savedItems, setSavedItems] = useState<SavedItem[]>(() => {
    const saved = localStorage.getItem('estateflow_saved');
    return saved ? JSON.parse(saved) : [
      { propertyId: 'prop-1', savedAt: new Date().toISOString(), tag: 'Dream Home', note: 'Unbelievable Golden Gate view!' },
      { propertyId: 'prop-2', savedAt: new Date().toISOString(), tag: 'Must See', note: 'Skyline penthouse terrace' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('estateflow_saved', JSON.stringify(savedItems));
  }, [savedItems]);

  // Compared Properties State with localStorage persistence
  const [comparedIds, setComparedIds] = useState<string[]>(() => {
    const comp = localStorage.getItem('estateflow_compare');
    return comp ? JSON.parse(comp) : ['prop-1', 'prop-3'];
  });

  useEffect(() => {
    localStorage.setItem('estateflow_compare', JSON.stringify(comparedIds));
  }, [comparedIds]);

  // Search Filters State
  const initialFilters: SearchFilters = {
    listingType: 'buy',
    city: '',
    minPrice: 100000,
    maxPrice: 5000000,
    propertyTypes: [],
    minBeds: 0,
    minBaths: 0,
    minSqft: 0,
    maxSqft: 10000,
    amenities: [],
    sortBy: 'featured',
    keyword: '',
    radiusMiles: 15,
  };

  const [filters, setFilters] = useState<SearchFilters>(initialFilters);

  // Modals State
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [bookingProperty, setBookingProperty] = useState<Property | null>(null);
  const [isValuerOpen, setIsValuerOpen] = useState<boolean>(false);
  const [isListModalOpen, setIsListModalOpen] = useState<boolean>(false);
  const [isAdvancedFiltersOpen, setIsAdvancedFiltersOpen] = useState<boolean>(false);

  // Filter Logic Computation
  const filteredProperties = useMemo(() => {
    return MOCK_PROPERTIES.filter((prop) => {
      // Listing type match
      if (filters.listingType && prop.listingType !== filters.listingType) return false;

      // City match
      if (filters.city && filters.city !== 'All Cities' && !prop.location.city.toLowerCase().includes(filters.city.toLowerCase())) {
        return false;
      }

      // Max price match
      if (filters.maxPrice < 5000000 && prop.price > filters.maxPrice) return false;
      if (filters.minPrice > 100000 && prop.price < filters.minPrice) return false;

      // Beds & Baths match
      if (filters.minBeds > 0 && prop.specs.beds < filters.minBeds) return false;
      if (filters.minBaths > 0 && prop.specs.baths < filters.minBaths) return false;

      // Property Type match
      if (filters.propertyTypes.length > 0 && !filters.propertyTypes.includes(prop.propertyType)) {
        return false;
      }

      // Sqft match
      if (filters.minSqft > 0 && prop.specs.sqft < filters.minSqft) return false;

      // Amenities match
      if (filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every((a) => prop.amenities.includes(a));
        if (!hasAllAmenities) return false;
      }

      // Keyword match
      if (filters.keyword.trim()) {
        const kw = filters.keyword.toLowerCase();
        const textToSearch = `${prop.title} ${prop.overview} ${prop.location.neighborhood} ${prop.amenities.join(' ')} ${prop.features.join(' ')}`.toLowerCase();
        if (!textToSearch.includes(kw)) return false;
      }

      return true;
    });
  }, [filters]);

  // Toggle Save Handler
  const handleToggleSave = (property: Property) => {
    setSavedItems((prev) => {
      const exists = prev.some((item) => item.propertyId === property.id);
      if (exists) {
        return prev.filter((item) => item.propertyId !== property.id);
      } else {
        return [...prev, { propertyId: property.id, savedAt: new Date().toISOString() }];
      }
    });
  };

  // Toggle Compare Handler
  const handleToggleCompare = (property: Property) => {
    setComparedIds((prev) => {
      if (prev.includes(property.id)) {
        return prev.filter((id) => id !== property.id);
      } else {
        if (prev.length >= 4) {
          alert('You can compare up to 4 properties at a time.');
          return prev;
        }
        return [...prev, property.id];
      }
    });
  };

  const handleUpdateSavedNote = (propertyId: string, note: string, tag?: SavedItem['tag']) => {
    setSavedItems((prev) =>
      prev.map((item) => (item.propertyId === propertyId ? { ...item, note, tag } : item))
    );
  };

  const handleFilterChange = (updated: Partial<SearchFilters>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  const comparedPropertiesList = useMemo(() => {
    return MOCK_PROPERTIES.filter((p) => comparedIds.includes(p.id));
  }, [comparedIds]);

  return (
    <div className="relative min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white transition-colors duration-300">
      {/* Top Navigation Bar with Language Switcher */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCount={savedItems.length}
        compareCount={comparedIds.length}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        currentLang={currentLang}
        onLanguageChange={(lang) => setCurrentLang(lang)}
        onOpenListModal={() => setIsListModalOpen(true)}
        onOpenValuerModal={() => setIsValuerOpen(true)}
      />

      <main className="flex-1">
        {activeTab === 'explore' && (
          <>
            {/* Landing Hero & Search Header */}
            <HeroSection
              filters={filters}
              onFilterChange={handleFilterChange}
              onOpenAdvancedFilters={() => setIsAdvancedFiltersOpen(true)}
              totalResultsCount={filteredProperties.length}
              currentLang={currentLang}
            />

            {/* Dual View Property Browser (Grid & Interactive Map) */}
            <DualViewBrowser
              properties={filteredProperties}
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
              savedIds={savedItems.map((s) => s.propertyId)}
              comparedIds={comparedIds}
              onToggleSave={handleToggleSave}
              onToggleCompare={handleToggleCompare}
              onSelectProperty={(prop) => setSelectedProperty(prop)}
              onBookTour={(prop) => setBookingProperty(prop)}
              onOpenAdvancedFilters={() => setIsAdvancedFiltersOpen(true)}
              selectedProperty={selectedProperty}
              currentLang={currentLang}
            />

            {/* Expanded Premium Sections (Featured Collections, AI Teaser, Agents, Testimonials, FAQ) */}
            <HomepageExpandedSections
              properties={MOCK_PROPERTIES}
              onSelectProperty={(prop) => setSelectedProperty(prop)}
              onOpenValuerModal={() => setIsValuerOpen(true)}
              onBookTour={(prop) => setBookingProperty(prop)}
              currentLang={currentLang}
            />
          </>
        )}

        {/* Analytics & Private Telemetry Dashboard */}
        {activeTab === 'analytics' && (
          <AnalyticsDashboard
            savedItems={savedItems}
            allProperties={MOCK_PROPERTIES}
            onSelectProperty={(prop) => setSelectedProperty(prop)}
            onBookTour={(prop) => setBookingProperty(prop)}
          />
        )}

        {/* Saved & Compare Dashboard Views */}
        {(activeTab === 'saved' || activeTab === 'compare') && (
          <SavedAndCompareDashboard
            viewMode={activeTab}
            savedItems={savedItems}
            comparedProperties={comparedPropertiesList}
            allProperties={MOCK_PROPERTIES}
            onRemoveSaved={(id) => setSavedItems((prev) => prev.filter((s) => s.propertyId !== id))}
            onRemoveCompare={(id) => setComparedIds((prev) => prev.filter((c) => c !== id))}
            onSelectProperty={(prop) => setSelectedProperty(prop)}
            onBookTour={(prop) => setBookingProperty(prop)}
            onUpdateSavedNote={handleUpdateSavedNote}
          />
        )}
      </main>

      {/* Floating AI Chat Assistant Drawer */}
      <AIChatDrawer
        onSelectProperty={(prop) => setSelectedProperty(prop)}
        onOpenValuer={() => setIsValuerOpen(true)}
      />

      {/* Property Showcase Detail Modal */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          isSaved={savedItems.some((s) => s.propertyId === selectedProperty.id)}
          isCompared={comparedIds.includes(selectedProperty.id)}
          onClose={() => setSelectedProperty(null)}
          onToggleSave={handleToggleSave}
          onToggleCompare={handleToggleCompare}
          onOpenBookingModal={(prop) => {
            setSelectedProperty(null);
            setBookingProperty(prop);
          }}
          currentLang={currentLang}
        />
      )}

      {/* Tour Booking Multi-Step Modal */}
      {bookingProperty && (
        <TourBookingModal
          property={bookingProperty}
          onClose={() => setBookingProperty(null)}
          onBookingComplete={(booking) => {
            console.log('Tour booked successfully:', booking);
          }}
        />
      )}

      {/* AI Property Valuer Engine Modal */}
      {isValuerOpen && <AIValuerModal onClose={() => setIsValuerOpen(false)} />}

      {/* Homeowner List Property Modal */}
      {isListModalOpen && <ListPropertyModal onClose={() => setIsListModalOpen(false)} />}

      {/* Advanced Filter Modal */}
      {isAdvancedFiltersOpen && (
        <AdvancedFilterModal
          filters={filters}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          onClose={() => setIsAdvancedFiltersOpen(false)}
          totalFilteredCount={filteredProperties.length}
        />
      )}

      {/* Footer */}
      <Footer currentLang={currentLang} />
    </div>
  );
}
