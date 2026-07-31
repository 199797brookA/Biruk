import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, Layers, Maximize2, Sparkles, Navigation } from 'lucide-react';
import { Property } from '../types';

interface InteractiveMapProps {
  properties: Property[];
  selectedProperty: Property | null;
  onSelectProperty: (property: Property) => void;
  hoveredPropertyId?: string | null;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  properties,
  selectedProperty,
  onSelectProperty,
  hoveredPropertyId,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});
  const [mapStyle, setMapStyle] = useState<'light' | 'dark' | 'satellite'>('dark');

  const tileLayerUrls = {
    dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    light: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  };

  const tileLayerRef = useRef<L.TileLayer | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Default center: San Francisco / US average center if mixed
      const initialLat = properties[0]?.location.lat || 37.7749;
      const initialLng = properties[0]?.location.lng || -122.4194;

      const map = L.map(mapContainerRef.current, {
        center: [initialLat, initialLng],
        zoom: 11,
        zoomControl: false,
      });

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      tileLayerRef.current = L.tileLayer(tileLayerUrls[mapStyle], {
        attribution: '&copy; OpenStreetMap &copy; CARTO &copy; Esri',
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Handle Tile Style Switch
  useEffect(() => {
    if (mapInstanceRef.current && tileLayerRef.current) {
      mapInstanceRef.current.removeLayer(tileLayerRef.current);
      tileLayerRef.current = L.tileLayer(tileLayerUrls[mapStyle], {
        attribution: '&copy; OpenStreetMap',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);
    }
  }, [mapStyle]);

  // Update Markers when properties or selection changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    (Object.values(markersRef.current) as L.Marker[]).forEach((marker) => marker.remove());
    markersRef.current = {};

    if (properties.length === 0) return;

    const bounds = L.latLngBounds([]);

    properties.forEach((prop) => {
      const isSelected = selectedProperty?.id === prop.id;
      const isHovered = hoveredPropertyId === prop.id;

      const formattedPrice = prop.listingType === 'rent'
        ? `$${(prop.price / 1000).toFixed(1)}k/mo`
        : prop.price >= 1000000
        ? `$${(prop.price / 1000000).toFixed(2)}M`
        : `$${(prop.price / 1000).toFixed(0)}k`;

      const markerHtml = `
        <div class="custom-map-pin group cursor-pointer transform transition-all duration-300 ${
          isSelected ? 'scale-125 z-30' : isHovered ? 'scale-110 z-20' : 'scale-100 z-10'
        }">
          <div class="px-2.5 py-1 rounded-full text-xs font-black shadow-xl flex items-center gap-1 transition-all ${
            isSelected
              ? 'bg-indigo-600 text-white border-2 border-white ring-4 ring-indigo-500/30'
              : isHovered
              ? 'bg-indigo-500 text-white border border-white'
              : 'bg-slate-900 text-white border border-slate-700 hover:bg-indigo-600 hover:text-white'
          }">
            <span>${formattedPrice}</span>
          </div>
          <div class="w-2 h-2 mx-auto -mt-0.5 rotate-45 ${
            isSelected ? 'bg-indigo-600' : isHovered ? 'bg-indigo-500' : 'bg-slate-900'
          }"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: markerHtml,
        className: 'custom-leaflet-div-icon',
        iconSize: [60, 30],
        iconAnchor: [30, 30],
      });

      const marker = L.marker([prop.location.lat, prop.location.lng], { icon: customIcon }).addTo(map);

      // Create Micro Card Popup
      const popupContent = `
        <div class="p-2 w-64 text-slate-900 font-sans">
          <div class="relative h-28 w-full mb-2 rounded-lg overflow-hidden bg-slate-100">
            <img src="${prop.images[0]}" alt="${prop.title}" class="w-full h-full object-cover" />
            <div class="absolute top-1 left-1 px-2 py-0.5 rounded bg-indigo-600 text-white text-[10px] font-bold uppercase">
              ${prop.propertyType}
            </div>
          </div>
          <div class="font-extrabold text-base text-slate-900 mb-0.5">
            ${prop.listingType === 'rent' ? `$${prop.price.toLocaleString()}/mo` : `$${prop.price.toLocaleString()}`}
          </div>
          <div class="font-bold text-xs text-slate-800 line-clamp-1 mb-1">${prop.title}</div>
          <div class="text-[11px] text-slate-500 flex items-center justify-between font-semibold border-t pt-1">
            <span>${prop.specs.beds} Beds • ${prop.specs.baths} Baths</span>
            <span>${prop.specs.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent, {
        closeButton: false,
        offset: [0, -20],
        className: 'estateflow-leaflet-popup',
      });

      marker.on('click', () => {
        onSelectProperty(prop);
      });

      marker.on('mouseover', () => {
        marker.openPopup();
      });

      markersRef.current[prop.id] = marker;
      bounds.extend([prop.location.lat, prop.location.lng]);
    });

    // Fit bounds if multiple properties and not explicitly zooming to one
    if (properties.length > 1 && !selectedProperty) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 13 });
    } else if (selectedProperty) {
      map.flyTo([selectedProperty.location.lat, selectedProperty.location.lng], 14, {
        duration: 1.2,
      });
    }
  }, [properties, selectedProperty, hoveredPropertyId]);

  // Recenter Map Button Handler
  const handleRecenter = () => {
    if (!mapInstanceRef.current || properties.length === 0) return;
    const bounds = L.latLngBounds(properties.map((p) => [p.location.lat, p.location.lng]));
    mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] });
  };

  return (
    <div className="relative w-full h-full min-h-[450px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg">
      {/* Leaflet Map Div */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Top Map Layer Control Bar */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/90 text-white backdrop-blur-md border border-slate-700/80 shadow-lg text-xs font-semibold">
        {(['dark', 'light', 'satellite'] as const).map((style) => (
          <button
            key={style}
            onClick={() => setMapStyle(style)}
            className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
              mapStyle === style
                ? 'bg-amber-500 text-slate-950 font-extrabold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            {style}
          </button>
        ))}
      </div>

      {/* Top Right Recenter Button */}
      <div className="absolute top-3 right-3 z-10">
        <button
          onClick={handleRecenter}
          title="Recenter Map Bounds"
          className="p-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-900 text-white backdrop-blur-md border border-slate-700/80 shadow-lg transition-transform hover:scale-105"
        >
          <Navigation className="w-4 h-4 text-amber-400" />
        </button>
      </div>

      {/* Floating Property Counter Badge Bottom Left */}
      <div className="absolute bottom-4 left-4 z-10 px-3 py-1.5 rounded-xl bg-slate-900/90 text-white text-xs font-bold border border-slate-700/80 shadow-lg flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
        {properties.length} Markers Plotted
      </div>
    </div>
  );
};
