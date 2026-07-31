export type ListingType = 'buy' | 'rent' | 'sold';

export type PropertyType = 
  | 'Single Family' 
  | 'Condo' 
  | 'Townhouse' 
  | 'Luxury Villa' 
  | 'Penthouse' 
  | 'Multi-Family';

export type PropertyBadge = 'Featured' | 'Price Drop' | 'New' | 'Exclusive' | 'Hot Deal';

export interface LocationInfo {
  address: string;
  city: string;
  state: string;
  zip: string;
  lat: number;
  lng: number;
  neighborhood: string;
}

export interface PropertySpecs {
  beds: number;
  baths: number;
  sqft: number;
  pricePerSqft: number;
  yearBuilt: number;
  lotSizeSqft?: number;
  hoaMonthly?: number;
  status: 'Active' | 'Pending' | 'Under Contract' | 'Sold';
  parkingSpaces: number;
  heatingCooling: string;
}

export interface RoomDetail {
  name: string;
  dimensions: string;
  sqft: number;
  description?: string;
}

export interface FloorPlanLevel {
  levelName: string; // e.g., "Main Level", "Second Floor", "Finished Basement"
  sqft: number;
  rooms: RoomDetail[];
  imageUrl?: string;
}

export interface NeighborhoodScores {
  walkability: number; // 0 - 100
  transit: number; // 0 - 100
  schools: number; // 0 - 10
  safety: number; // 0 - 100
  soundScore: number; // 0 - 100
  highlights: string[];
}

export interface AgentInfo {
  name: string;
  title: string;
  phone: string;
  email: string;
  avatar: string;
  rating: number; // e.g. 4.9
  reviewCount: number;
  salesCount: number;
}

export interface PriceHistoryEvent {
  date: string;
  price: number;
  event: 'Listed' | 'Price Change' | 'Pending' | 'Sold';
  priceChangeAmount?: number;
}

export interface Property {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  listingType: ListingType;
  propertyType: PropertyType;
  location: LocationInfo;
  specs: PropertySpecs;
  images: string[];
  badges: PropertyBadge[];
  amenities: string[];
  overview: string;
  features: string[];
  floorPlans: FloorPlanLevel[];
  neighborhood: NeighborhoodScores;
  agent: AgentInfo;
  priceHistory: PriceHistoryEvent[];
  openHouseDates?: string[];
  virtualTourUrl?: string;
  videoUrl?: string;
  createdAt: string;
}

export interface SearchFilters {
  listingType: ListingType;
  city: string;
  minPrice: number;
  maxPrice: number;
  propertyTypes: PropertyType[];
  minBeds: number;
  minBaths: number;
  minSqft: number;
  maxSqft: number;
  amenities: string[];
  sortBy: 'featured' | 'price_asc' | 'price_desc' | 'newest' | 'sqft_desc';
  keyword: string;
  radiusMiles: number;
  badgesOnly?: PropertyBadge[];
}

export interface SavedItem {
  propertyId: string;
  savedAt: string;
  note?: string;
  tag?: 'Must See' | 'Dream Home' | 'Investment' | 'Backup';
}

export interface TourBooking {
  id: string;
  propertyId: string;
  tourType: 'in_person' | 'virtual';
  date: string;
  timeSlot: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  notes?: string;
  status: 'confirmed' | 'pending';
  createdAt: string;
}

export interface MortgageCalculatorParams {
  homePrice: number;
  downPaymentPercent: number;
  downPaymentAmount: number;
  interestRate: number;
  loanTermYears: number;
  propertyTaxRate: number; // percentage per year (e.g. 1.25)
  homeInsuranceAnnual: number;
  hoaMonthly: number;
}

export interface MortgageBreakdown {
  monthlyPrincipalAndInterest: number;
  monthlyPropertyTax: number;
  monthlyInsurance: number;
  monthlyHoa: number;
  totalMonthlyPayment: number;
  totalLoanAmount: number;
  totalInterestPaid: number;
  totalPaymentsOverTerm: number;
}

export interface AIValuationInput {
  address: string;
  city: string;
  propertyType: PropertyType;
  beds: number;
  baths: number;
  sqft: number;
  yearBuilt: number;
  condition: 'Fair' | 'Good' | 'Excellent' | 'Luxury Renovated';
}

export interface AIValuationResult {
  estimatedValue: number;
  valueRangeLow: number;
  valueRangeHigh: number;
  estimatedMonthlyRent: number;
  grossYieldPercent: number;
  confidenceScore: number; // 0 - 100
  keyFactors: { label: string; impact: string; isPositive: boolean }[];
  marketTrend: string;
}
