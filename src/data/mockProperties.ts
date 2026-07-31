import { Property } from '../types';

export const MOCK_PROPERTIES: Property[] = [
  // --- SAN FRANCISCO ---
  {
    id: 'sf-1',
    title: 'The Grand Modern Vista Residence',
    price: 3450000,
    originalPrice: 3600000,
    listingType: 'buy',
    propertyType: 'Luxury Villa',
    location: {
      address: '2840 Pacific Heights Blvd',
      city: 'San Francisco',
      state: 'CA',
      zip: '94115',
      neighborhood: 'Pacific Heights',
      lat: 37.7925,
      lng: -122.4382
    },
    specs: {
      beds: 5,
      baths: 5.5,
      sqft: 5200,
      pricePerSqft: 663,
      yearBuilt: 2023,
      lotSizeSqft: 8500,
      hoaMonthly: 450,
      status: 'Active',
      parkingSpaces: 3,
      heatingCooling: 'Radiant Floor Heating & Central AC'
    },
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1600&q=80'
    ],
    badges: ['Featured', 'Price Drop'],
    amenities: ['Pool', 'Garage', 'Gym', 'Pet-Friendly', 'Waterfront', 'EV Charger', 'Solar Panels', 'View', 'Air Conditioning'],
    overview: 'An architectural masterpiece in the heart of Pacific Heights. Featuring floor-to-ceiling glass walls with panoramic Golden Gate Bridge and Bay views, custom Italian oak cabinetry, temperature-controlled wine cellar, and a zero-edge infinity pool.',
    features: [
      'Panoramic Golden Gate Bridge & San Francisco Bay Views',
      'Custom Boffi Italian Kitchen with Gaggenau Appliances',
      'Infinity Edge Swimming Pool & Heated Spa',
      'Integrated Smart Home Automation (Savant System)',
      'Tesla Powerwall Solar Storage System & Dual EV Chargers',
      'Private Master Suite Sanctuary with Dual Walk-in Closets'
    ],
    floorPlans: [
      {
        levelName: 'Main Level',
        sqft: 2400,
        rooms: [
          { name: 'Great Living Room', dimensions: '28 x 20 ft', sqft: 560, description: 'Soaring 14ft ceilings with fireplace' },
          { name: 'Chef Kitchen & Dining', dimensions: '24 x 18 ft', sqft: 432, description: 'Double islands and marble waterfall counters' },
          { name: 'Guest Bedroom Suite', dimensions: '16 x 14 ft', sqft: 224, description: 'Ensuite bath and terrace access' }
        ]
      },
      {
        levelName: 'Upper Level',
        sqft: 2000,
        rooms: [
          { name: 'Master Suite', dimensions: '26 x 22 ft', sqft: 572, description: 'Private balcony overlooking SF Bay' },
          { name: 'Bedroom 2', dimensions: '15 x 14 ft', sqft: 210, description: 'Ensuite bathroom' }
        ]
      }
    ],
    neighborhood: {
      walkability: 94,
      transit: 88,
      schools: 9.5,
      safety: 96,
      soundScore: 82,
      highlights: ['Alta Plaza Park (3 min walk)', 'Mollie Stone’s Gourmet Market', 'Top-rated Town School for Boys', 'Presidio Trails access']
    },
    agent: {
      name: 'Victoria Vance',
      title: 'Brook REAL ESTATE Senior Partner',
      phone: '(415) 890-3211',
      email: 'victoria@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      rating: 4.98,
      reviewCount: 142,
      salesCount: 89
    },
    priceHistory: [
      { date: '2026-06-15', price: 3450000, event: 'Price Change', priceChangeAmount: -150000 },
      { date: '2026-04-01', price: 3600000, event: 'Listed' }
    ],
    openHouseDates: ['Sat, Aug 8 • 1:00 PM - 4:00 PM', 'Sun, Aug 9 • 2:00 PM - 5:00 PM'],
    createdAt: '2026-04-01'
  },
  {
    id: 'sf-2',
    title: 'Presidio Heights Modern Glass Estate',
    price: 4950000,
    listingType: 'buy',
    propertyType: 'Single Family',
    location: {
      address: '38 Presidio Terrace',
      city: 'San Francisco',
      state: 'CA',
      zip: '94118',
      neighborhood: 'Presidio Heights',
      lat: 37.788,
      lng: -122.46
    },
    specs: {
      beds: 6,
      baths: 6.5,
      sqft: 6100,
      pricePerSqft: 811,
      yearBuilt: 2024,
      lotSizeSqft: 10200,
      hoaMonthly: 500,
      status: 'Active',
      parkingSpaces: 4,
      heatingCooling: 'Dual Zone Climate AC & Heated Flooring'
    },
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1600&q=80'
    ],
    badges: ['Exclusive', 'New'],
    amenities: ['Pool', 'Garage', 'Gym', 'Pet-Friendly', 'EV Charger', 'Solar Panels', 'View', 'Air Conditioning'],
    overview: 'Exclusive Presidio Heights gated sanctuary surrounded by towering eucalyptus trees. Features a heated indoor lap pool, full-height floor-to-ceiling glass atrium, automated privacy louvers, and private guest villa.',
    features: [
      'Gated Entry Security with 24/7 Gatekeeper',
      'Indoor Heated Olympic Lap Pool with Hydrotherapy Spa',
      'Sub-Zero Professional Kitchen Suite with Dual Butler Pantries'
    ],
    floorPlans: [
      {
        levelName: 'Main Residence Level',
        sqft: 3500,
        rooms: [{ name: 'Grand Atrium', dimensions: '30 x 24 ft', sqft: 720 }]
      }
    ],
    neighborhood: {
      walkability: 91,
      transit: 85,
      schools: 9.8,
      safety: 99,
      soundScore: 92,
      highlights: ['Presidio National Park Gate', 'San Francisco Golf Club', 'Clement St Dining']
    },
    agent: {
      name: 'Victoria Vance',
      title: 'Brook REAL ESTATE Senior Partner',
      phone: '(415) 890-3211',
      email: 'victoria@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      rating: 4.98,
      reviewCount: 142,
      salesCount: 89
    },
    priceHistory: [{ date: '2026-07-12', price: 4950000, event: 'Listed' }],
    createdAt: '2026-07-12'
  },
  {
    id: 'sf-3',
    title: 'Telegraph Hill Bay View Penthouse',
    price: 2890000,
    listingType: 'buy',
    propertyType: 'Penthouse',
    location: {
      address: '450 Montgomery St PH2',
      city: 'San Francisco',
      state: 'CA',
      zip: '94104',
      neighborhood: 'Financial District / Telegraph Hill',
      lat: 37.794,
      lng: -122.403
    },
    specs: {
      beds: 3,
      baths: 3,
      sqft: 3100,
      pricePerSqft: 932,
      yearBuilt: 2022,
      hoaMonthly: 890,
      status: 'Active',
      parkingSpaces: 2,
      heatingCooling: 'Central Multi-Zone HVAC'
    },
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=80'
    ],
    badges: ['Featured'],
    amenities: ['Gym', 'Pet-Friendly', 'Waterfront', 'View', 'Air Conditioning'],
    overview: 'Soaring Telegraph Hill penthouse offering breathtaking 270-degree views of Coit Tower, Bay Bridge, and Alcatraz Island. Features wrapping view balcony and custom teak finishes.',
    features: ['Wrapping Glass Balcony', 'Coit Tower & Bay Bridge Views', 'Private Elevator Key Entrance'],
    floorPlans: [{ levelName: 'Penthouse Level', sqft: 3100, rooms: [{ name: 'Sky Lounge', dimensions: '25 x 20 ft', sqft: 500 }] }],
    neighborhood: { walkability: 99, transit: 98, schools: 9.2, safety: 94, soundScore: 80, highlights: ['Coit Tower', 'Ferry Building Market'] },
    agent: {
      name: 'Victoria Vance',
      title: 'Brook REAL ESTATE Senior Partner',
      phone: '(415) 890-3211',
      email: 'victoria@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      rating: 4.98,
      reviewCount: 142,
      salesCount: 89
    },
    priceHistory: [{ date: '2026-05-18', price: 2890000, event: 'Listed' }],
    createdAt: '2026-05-18'
  },

  // --- MIAMI ---
  {
    id: 'mia-1',
    title: 'The Sky Glass Skyline Penthouse',
    price: 4850000,
    listingType: 'buy',
    propertyType: 'Penthouse',
    location: {
      address: '500 Brickell Ave Penthouse 4801',
      city: 'Miami',
      state: 'FL',
      zip: '33131',
      neighborhood: 'Brickell Financial District',
      lat: 25.7617,
      lng: -80.1918
    },
    specs: {
      beds: 4,
      baths: 4.5,
      sqft: 4400,
      pricePerSqft: 1102,
      yearBuilt: 2024,
      hoaMonthly: 1850,
      status: 'Active',
      parkingSpaces: 3,
      heatingCooling: 'Dual Zone Central HVAC'
    },
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=80'
    ],
    badges: ['Featured', 'Exclusive'],
    amenities: ['Pool', 'Garage', 'Gym', 'Pet-Friendly', 'Waterfront', 'Air Conditioning', 'View'],
    overview: 'Soaring 48 stories above Biscayne Bay, this ultra-exclusive penthouse delivers 360-degree ocean and city skyline vistas. Features a private rooftop pool deck, summer kitchen, motorized glass partitions, and 24/7 concierge service.',
    features: [
      'Private Rooftop Plunge Pool & Sky Lounge Terrace',
      'Direct Elevator Access Opening into Private Foyer',
      'Sub-Zero & Wolf Kitchen Suite with Quartzite Countertops',
      'Resort-Style Building Amenities: Rooftop Tennis, Spa, Private Marina'
    ],
    floorPlans: [
      {
        levelName: 'Penthouse Main Residence',
        sqft: 3200,
        rooms: [
          { name: 'Sky Lounge Salon', dimensions: '30 x 22 ft', sqft: 660 },
          { name: 'Primary Suite Sanctuary', dimensions: '22 x 18 ft', sqft: 396 }
        ]
      }
    ],
    neighborhood: {
      walkability: 96,
      transit: 90,
      schools: 8.4,
      safety: 92,
      soundScore: 78,
      highlights: ['Brickell City Centre', 'Sugar Rooftop Bar', 'Underline Park Trail', 'Miami River Walk']
    },
    agent: {
      name: 'Marcus Sterling',
      title: 'Brook REAL ESTATE Managing Director',
      phone: '(305) 774-9000',
      email: 'marcus@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
      rating: 4.95,
      reviewCount: 98,
      salesCount: 112
    },
    priceHistory: [
      { date: '2026-05-10', price: 4850000, event: 'Listed' }
    ],
    createdAt: '2026-05-10'
  },
  {
    id: 'mia-2',
    title: 'Star Island Modern Waterfront Villa',
    price: 8900000,
    listingType: 'buy',
    propertyType: 'Luxury Villa',
    location: {
      address: '22 Star Island Dr',
      city: 'Miami',
      state: 'FL',
      zip: '33139',
      neighborhood: 'Star Island',
      lat: 25.778,
      lng: -80.151
    },
    specs: {
      beds: 7,
      baths: 8.5,
      sqft: 8500,
      pricePerSqft: 1047,
      yearBuilt: 2024,
      lotSizeSqft: 22000,
      hoaMonthly: 900,
      status: 'Active',
      parkingSpaces: 5,
      heatingCooling: 'Multi-Zone Commercial AC & Humidity Control'
    },
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80'
    ],
    badges: ['Exclusive', 'Hot Deal'],
    amenities: ['Pool', 'Garage', 'Gym', 'Pet-Friendly', 'Waterfront', 'EV Charger', 'Solar Panels', 'View', 'Air Conditioning'],
    overview: 'Star Island premier deep-water estate offering 100ft of private dockage for mega-yachts. Includes infinity pool overlooking downtown Miami skyline, outdoor cinema, wellness spa, and private guard house.',
    features: [
      '100ft Private Deep-Water Mega-Yacht Dock',
      'Infinity Pool with Submerged Sun Loungers & Fire Pit',
      'Automated Security & Guard Gate Entry'
    ],
    floorPlans: [
      {
        levelName: 'Ground Resort Estate',
        sqft: 5000,
        rooms: [{ name: 'Waterfront Living Room', dimensions: '35 x 25 ft', sqft: 875 }]
      }
    ],
    neighborhood: {
      walkability: 70,
      transit: 65,
      schools: 8.9,
      safety: 99,
      soundScore: 94,
      highlights: ['Biscayne Bay Access', 'South Beach Marina', 'Lincoln Road']
    },
    agent: {
      name: 'Marcus Sterling',
      title: 'Brook REAL ESTATE Managing Director',
      phone: '(305) 774-9000',
      email: 'marcus@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
      rating: 4.95,
      reviewCount: 98,
      salesCount: 112
    },
    priceHistory: [{ date: '2026-06-05', price: 8900000, event: 'Listed' }],
    createdAt: '2026-06-05'
  },
  {
    id: 'mia-3',
    title: 'Coral Gables Mediterranean Estate',
    price: 3650000,
    listingType: 'buy',
    propertyType: 'Single Family',
    location: {
      address: '1240 Coral Way',
      city: 'Miami',
      state: 'FL',
      zip: '33134',
      neighborhood: 'Coral Gables',
      lat: 25.75,
      lng: -80.26
    },
    specs: {
      beds: 5,
      baths: 5,
      sqft: 4800,
      pricePerSqft: 760,
      yearBuilt: 2023,
      lotSizeSqft: 14000,
      hoaMonthly: 250,
      status: 'Active',
      parkingSpaces: 3,
      heatingCooling: 'Central Air Conditioning'
    },
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80'
    ],
    badges: ['New'],
    amenities: ['Pool', 'Garage', 'Pet-Friendly', 'Air Conditioning'],
    overview: 'Elegant Mediterranean revival sanctuary surrounded by lush Banyan trees. Heated resort pool, summer kitchen, and private guest quarters.',
    features: ['Heated Saltwater Swimming Pool', 'Banyan Tree Canopy Driveway', 'Custom Wine Cellar'],
    floorPlans: [{ levelName: 'Main Manor', sqft: 4800, rooms: [{ name: 'Great Room', dimensions: '28 x 20 ft', sqft: 560 }] }],
    neighborhood: { walkability: 85, transit: 75, schools: 9.6, safety: 97, soundScore: 90, highlights: ['Venetian Pool', 'Miracle Mile'] },
    agent: {
      name: 'Marcus Sterling',
      title: 'Brook REAL ESTATE Managing Director',
      phone: '(305) 774-9000',
      email: 'marcus@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
      rating: 4.95,
      reviewCount: 98,
      salesCount: 112
    },
    priceHistory: [{ date: '2026-07-08', price: 3650000, event: 'Listed' }],
    createdAt: '2026-07-08'
  },

  // --- AUSTIN ---
  {
    id: 'aus-1',
    title: 'Austin Hillside Organic Modern Estate',
    price: 1895000,
    listingType: 'buy',
    propertyType: 'Single Family',
    location: {
      address: '4102 Westlake Ridge Dr',
      city: 'Austin',
      state: 'TX',
      zip: '78746',
      neighborhood: 'Westlake Hills',
      lat: 30.2856,
      lng: -97.8012
    },
    specs: {
      beds: 4,
      baths: 4,
      sqft: 3850,
      pricePerSqft: 492,
      yearBuilt: 2022,
      lotSizeSqft: 15200,
      hoaMonthly: 125,
      status: 'Active',
      parkingSpaces: 3,
      heatingCooling: 'High-Efficiency Heat Pump & Multi-Zone Air Conditioning'
    },
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=80'
    ],
    badges: ['New', 'Featured'],
    amenities: ['Pool', 'Garage', 'Gym', 'Pet-Friendly', 'EV Charger', 'Solar Panels', 'View', 'Air Conditioning'],
    overview: 'Seamlessly integrated into the rolling Texas Hill Country landscape, this organic warm-modern home features native limestone facades, cedar beams, floor-to-ceiling glass, an outdoor kitchen, and a resort pool with Lake Austin breezes.',
    features: [
      'Top-Ranked Eanes Independent School District (Eanes ISD)',
      'Custom Heated Saltwater Pool & Outdoor Fire Pit Lounge',
      'Native Cedar & Lueders Limestone Architectural Finishes',
      'Whole House Water Filtration & Solar Array with 2 Wall Batteries'
    ],
    floorPlans: [
      {
        levelName: 'Single Story Main House',
        sqft: 3850,
        rooms: [
          { name: 'Great Room & Kitchen', dimensions: '32 x 22 ft', sqft: 704 },
          { name: 'Primary Suite Wing', dimensions: '24 x 18 ft', sqft: 432 }
        ]
      }
    ],
    neighborhood: {
      walkability: 65,
      transit: 58,
      schools: 9.9,
      safety: 98,
      soundScore: 94,
      highlights: ['Westlake High School (1 mile)', 'Wild Basin Wilderness Preserve', 'Lake Austin Boat Ramp', 'Mozart’s Coffee Roasters']
    },
    agent: {
      name: 'Elena Rostova',
      title: 'Brook REAL ESTATE Vice President',
      phone: '(512) 440-8821',
      email: 'elena@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
      rating: 4.96,
      reviewCount: 110,
      salesCount: 74
    },
    priceHistory: [
      { date: '2026-07-01', price: 1895000, event: 'Listed' }
    ],
    createdAt: '2026-07-01'
  },
  {
    id: 'aus-2',
    title: 'Lake Austin Contemporary Glass Manor',
    price: 3600000,
    listingType: 'buy',
    propertyType: 'Luxury Villa',
    location: {
      address: '2900 Lake Austin Blvd',
      city: 'Austin',
      state: 'TX',
      zip: '78703',
      neighborhood: 'Tarrytown / Lake Austin',
      lat: 30.3,
      lng: -97.77
    },
    specs: {
      beds: 5,
      baths: 5.5,
      sqft: 5100,
      pricePerSqft: 705,
      yearBuilt: 2023,
      lotSizeSqft: 18000,
      hoaMonthly: 150,
      status: 'Active',
      parkingSpaces: 3,
      heatingCooling: 'Geothermal Cooling & Radiant Heating'
    },
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80'
    ],
    badges: ['Featured', 'Exclusive'],
    amenities: ['Pool', 'Garage', 'Gym', 'Waterfront', 'EV Charger', 'Solar Panels', 'View', 'Air Conditioning'],
    overview: 'Lakefront architectural residence with direct motorized boat dock access. Designed with floating cantilevered staircases, custom brass kitchen accents, zero-edge pool, and wine vault.',
    features: [
      'Motorized Private Boat Slip with Electric Lift',
      'Cantilevered Glass Living Pavilion',
      'Zero-Edge Pool & Heated Spa'
    ],
    floorPlans: [
      {
        levelName: 'Lake Villa Main Level',
        sqft: 3000,
        rooms: [{ name: 'Glass Salon', dimensions: '30 x 22 ft', sqft: 660 }]
      }
    ],
    neighborhood: {
      walkability: 78,
      transit: 70,
      schools: 9.7,
      safety: 97,
      soundScore: 91,
      highlights: ['Deep Eddy Pool', 'Austin Country Club', 'Lady Bird Lake Trail']
    },
    agent: {
      name: 'Elena Rostova',
      title: 'Brook REAL ESTATE Vice President',
      phone: '(512) 440-8821',
      email: 'elena@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
      rating: 4.96,
      reviewCount: 110,
      salesCount: 74
    },
    priceHistory: [{ date: '2026-06-18', price: 3600000, event: 'Listed' }],
    createdAt: '2026-06-18'
  },

  // --- NEW YORK ---
  {
    id: 'ny-1',
    title: 'SoHo Cast-Iron Architectural Loft',
    price: 3800000,
    originalPrice: 3950000,
    listingType: 'buy',
    propertyType: 'Condo',
    location: {
      address: '112 Prince Street Apt 4B',
      city: 'New York',
      state: 'NY',
      zip: '10012',
      neighborhood: 'SoHo Historic District',
      lat: 40.7258,
      lng: -73.9984
    },
    specs: {
      beds: 3,
      baths: 3,
      sqft: 2900,
      pricePerSqft: 1310,
      yearBuilt: 1910,
      hoaMonthly: 2100,
      status: 'Active',
      parkingSpaces: 0,
      heatingCooling: 'Central Multi-Zone HVAC & Original Radiants'
    },
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnTheGrid.mp4',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753086-10f13f586d5d?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80'
    ],
    badges: ['Price Drop', 'Featured'],
    amenities: ['Gym', 'Pet-Friendly', 'Air Conditioning'],
    overview: 'Authentic 19th-century Soho cast-iron loft updated with minimalist museum-grade aesthetic. Boasts 13-foot exposed timber beam ceilings, original Corinthian columns, oversized west-facing arched windows, and key-locked elevator entry.',
    features: [
      'Authentic Cast-Iron Building with Keyed Elevator Access',
      'Original Exposed Brick & 13ft Structural Timber Beams',
      'Custom Polished Concrete Floors with Radiant Heating',
      'Bespoke Minimalist Walnut Kitchen & Marble Island'
    ],
    floorPlans: [
      {
        levelName: 'Loft Floor Plan',
        sqft: 2900,
        rooms: [
          { name: 'Main Gallery & Living', dimensions: '38 x 26 ft', sqft: 988 },
          { name: 'Primary Suite', dimensions: '20 x 16 ft', sqft: 320 }
        ]
      }
    ],
    neighborhood: {
      walkability: 100,
      transit: 100,
      schools: 9.0,
      safety: 91,
      soundScore: 75,
      highlights: ['Prince St Subway (N/R/W) 1 min away', 'Balthazar Restaurant', 'Dean & DeLuca historic corner', 'Equinox SoHo']
    },
    agent: {
      name: 'Julian Sterling',
      title: 'Brook REAL ESTATE Manhattan Partner',
      phone: '(212) 555-0199',
      email: 'julian@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      rating: 4.97,
      reviewCount: 165,
      salesCount: 140
    },
    priceHistory: [
      { date: '2026-06-20', price: 3800000, event: 'Price Change', priceChangeAmount: -150000 },
      { date: '2026-03-10', price: 3950000, event: 'Listed' }
    ],
    createdAt: '2026-03-10'
  },
  {
    id: 'ny-2',
    title: 'Central Park South Panoramic Penthouse',
    price: 12500000,
    listingType: 'buy',
    propertyType: 'Penthouse',
    location: {
      address: '220 Central Park South PH52',
      city: 'New York',
      state: 'NY',
      zip: '10019',
      neighborhood: 'Central Park South',
      lat: 40.766,
      lng: -73.98
    },
    specs: {
      beds: 5,
      baths: 5.5,
      sqft: 5800,
      pricePerSqft: 2155,
      yearBuilt: 2022,
      hoaMonthly: 4200,
      status: 'Active',
      parkingSpaces: 2,
      heatingCooling: 'Four-Pipe Central HVAC'
    },
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80'
    ],
    badges: ['Exclusive', 'Featured'],
    amenities: ['Pool', 'Garage', 'Gym', 'Pet-Friendly', 'Air Conditioning', 'View'],
    overview: 'Crown jewel of Central Park South. Unobstructed full-park panoramas from 60ft terrace. Private Jean-Georges resident dining room, screening room, and 82ft saltwater pool.',
    features: [
      'Full Unobstructed Central Park Parkside Panorama',
      '60ft Private Outdoor Parkview Loggia Terrace',
      'Private Resident Only Jean-Georges Dining Salon'
    ],
    floorPlans: [
      {
        levelName: 'Penthouse Main Suite',
        sqft: 4000,
        rooms: [{ name: 'Parkside Salon', dimensions: '36 x 26 ft', sqft: 936 }]
      }
    ],
    neighborhood: {
      walkability: 100,
      transit: 100,
      schools: 9.8,
      safety: 96,
      soundScore: 88,
      highlights: ['Central Park South Entrance', 'Bergdorf Goodman', 'Carnegie Hall']
    },
    agent: {
      name: 'Julian Sterling',
      title: 'Brook REAL ESTATE Manhattan Partner',
      phone: '(212) 555-0199',
      email: 'julian@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      rating: 4.97,
      reviewCount: 165,
      salesCount: 140
    },
    priceHistory: [{ date: '2026-05-15', price: 12500000, event: 'Listed' }],
    createdAt: '2026-05-15'
  },

  // --- SEATTLE ---
  {
    id: 'sea-1',
    title: 'Emerald City Waterfront Haven',
    price: 2750000,
    listingType: 'buy',
    propertyType: 'Single Family',
    location: {
      address: '3210 E Madison St Waterfront',
      city: 'Seattle',
      state: 'WA',
      zip: '98112',
      neighborhood: 'Madison Park / Lake Washington',
      lat: 47.6258,
      lng: -122.2784
    },
    specs: {
      beds: 4,
      baths: 4.5,
      sqft: 4100,
      pricePerSqft: 670,
      yearBuilt: 2021,
      lotSizeSqft: 9200,
      hoaMonthly: 85,
      status: 'Active',
      parkingSpaces: 2,
      heatingCooling: 'Geothermal Heat Pump & Air Conditioning'
    },
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80'
    ],
    badges: ['Hot Deal', 'Featured'],
    amenities: ['Waterfront', 'Garage', 'Pet-Friendly', 'EV Charger', 'Solar Panels', 'View', 'Air Conditioning'],
    overview: 'Direct Lake Washington waterfront luxury residence featuring a deep-water private boat dock, glass cedar sauna, expansive outdoor deck with Mount Rainier views, and green roof architecture.',
    features: [
      'Private Deep-Water Dock Accommodating Boats up to 40ft',
      'Unobstructed Panoramic Mount Rainier & Lake Views',
      'Custom Scandinavian Sauna & Cold Plunge Spa',
      'Energy-Independent Geothermal Heating System'
    ],
    floorPlans: [
      {
        levelName: 'Main Living Level',
        sqft: 2200,
        rooms: [{ name: 'Lake Pavilion Room', dimensions: '30 x 20 ft', sqft: 600 }]
      }
    ],
    neighborhood: {
      walkability: 88,
      transit: 76,
      schools: 9.3,
      safety: 95,
      soundScore: 92,
      highlights: ['Madison Park Beach', 'Seattle Tennis Club', 'Washington Park Arboretum']
    },
    agent: {
      name: 'Victoria Vance',
      title: 'Brook REAL ESTATE Senior Partner',
      phone: '(415) 890-3211',
      email: 'victoria@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      rating: 4.98,
      reviewCount: 142,
      salesCount: 89
    },
    priceHistory: [
      { date: '2026-06-01', price: 2750000, event: 'Listed' }
    ],
    createdAt: '2026-06-01'
  },

  // --- LOS ANGELES ---
  {
    id: 'la-1',
    title: 'Bel Air Coastal Mid-Century Sanctuary',
    price: 5200000,
    listingType: 'buy',
    propertyType: 'Luxury Villa',
    location: {
      address: '10420 Bellagio Rd',
      city: 'Los Angeles',
      state: 'CA',
      zip: '90077',
      neighborhood: 'Bel Air',
      lat: 34.0837,
      lng: -118.4452
    },
    specs: {
      beds: 6,
      baths: 7,
      sqft: 6800,
      pricePerSqft: 764,
      yearBuilt: 2023,
      lotSizeSqft: 28000,
      hoaMonthly: 300,
      status: 'Active',
      parkingSpaces: 4,
      heatingCooling: 'Central Multi-Zone AC & Smart Climate Controls'
    },
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1600&q=80'
    ],
    badges: ['Exclusive', 'Featured'],
    amenities: ['Pool', 'Garage', 'Gym', 'Pet-Friendly', 'EV Charger', 'Solar Panels', 'View', 'Air Conditioning'],
    overview: 'Gated Bel Air compound set on over half an acre of private lush landscaping. Offers tennis court, 75ft lap pool, separate guest house, 800-bottle wine cellar, and state-of-the-art Dolby Atmos screening room.',
    features: [
      'Gated Driveway with 8-Car Motor Court',
      '75ft Zero-Edge Lap Pool & Covered Outdoor Pergola Lounge',
      'Dolby Atmos 12-Seat Private Cinema Screening Room',
      'Fully Outfitted Detached 1-Bedroom Guest House'
    ],
    floorPlans: [
      {
        levelName: 'Ground Villa Estate',
        sqft: 4500,
        rooms: [{ name: 'Grand Salon & Dining Suite', dimensions: '36 x 24 ft', sqft: 864 }]
      }
    ],
    neighborhood: {
      walkability: 52,
      transit: 45,
      schools: 9.7,
      safety: 99,
      soundScore: 98,
      highlights: ['Bel-Air Country Club', 'UCLA Campus (5 mins)', 'Sunset Boulevard Strip']
    },
    agent: {
      name: 'Marcus Sterling',
      title: 'Brook REAL ESTATE Managing Director',
      phone: '(305) 774-9000',
      email: 'marcus@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
      rating: 4.95,
      reviewCount: 98,
      salesCount: 112
    },
    priceHistory: [{ date: '2026-05-22', price: 5200000, event: 'Listed' }],
    createdAt: '2026-05-22'
  },
  {
    id: 'la-2',
    title: 'Hollywood Hills Sunset View Modern',
    price: 3950000,
    listingType: 'buy',
    propertyType: 'Single Family',
    location: {
      address: '8400 Mulholland Dr',
      city: 'Los Angeles',
      state: 'CA',
      zip: '90046',
      neighborhood: 'Hollywood Hills West',
      lat: 34.12,
      lng: -118.36
    },
    specs: {
      beds: 4,
      baths: 4.5,
      sqft: 4200,
      pricePerSqft: 940,
      yearBuilt: 2024,
      lotSizeSqft: 14000,
      hoaMonthly: 0,
      status: 'Active',
      parkingSpaces: 3,
      heatingCooling: 'Dual Climate AC & Solar Battery'
    },
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80'
    ],
    badges: ['New', 'Featured'],
    amenities: ['Pool', 'Garage', 'Gym', 'Pet-Friendly', 'EV Charger', 'Solar Panels', 'View', 'Air Conditioning'],
    overview: 'Perched high above Sunset Strip with jetliner views from Downtown LA to the Pacific Ocean. Features cantilevered infinity pool, fire wall, motorized glass sliders, and soundproof recording studio.',
    features: [
      'Unobstructed Jetliner Views of LA Basin & Pacific Ocean',
      'Cantilevered Infinity Edge Pool with Integrated Fire Feature',
      'Custom Acoustically Isolated Production Studio Suite'
    ],
    floorPlans: [
      {
        levelName: 'Sunset Pavilion Level',
        sqft: 2800,
        rooms: [{ name: 'Sky Great Room', dimensions: '30 x 22 ft', sqft: 660 }]
      }
    ],
    neighborhood: {
      walkability: 60,
      transit: 55,
      schools: 9.3,
      safety: 96,
      soundScore: 90,
      highlights: ['Chateau Marmont', 'Runyon Canyon Park', 'Sunset Strip Dining']
    },
    agent: {
      name: 'Marcus Sterling',
      title: 'Brook REAL ESTATE Managing Director',
      phone: '(305) 774-9000',
      email: 'marcus@brookrealestate.com',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
      rating: 4.95,
      reviewCount: 98,
      salesCount: 112
    },
    priceHistory: [{ date: '2026-07-05', price: 3950000, event: 'Listed' }],
    createdAt: '2026-07-05'
  }
];

export const CITIES_LIST = [
  'All Cities',
  'San Francisco',
  'Miami',
  'Austin',
  'New York',
  'Seattle',
  'Los Angeles'
];

export const ALL_AMENITIES = [
  'Pool',
  'Garage',
  'Gym',
  'Pet-Friendly',
  'Waterfront',
  'EV Charger',
  'Solar Panels',
  'View',
  'Air Conditioning'
];
