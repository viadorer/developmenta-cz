export type ListingType = "sale" | "rent" | "auction" | "shares" | "project";
export type Category = "apartment" | "house" | "land" | "commercial" | "other";
export type Currency = "czk" | "eur" | "usd" | "gbp";

export type SortOption =
  | "featured"
  | "price_asc"
  | "price_desc"
  | "newest"
  | "oldest"
  | "area_desc"
  | "area_asc";

export interface PropertyImage {
  url: string;
  title?: string;
  order?: number;
}

export interface BrokerSummary {
  id: string;
  name: string;
  photo?: string;
  agencyName?: string;
}

export interface PropertyListItem {
  id: string;
  slug: string;
  title: string;
  listingType: ListingType;
  category: Category;
  subtype?: string;
  city: string;
  country: string;
  price: number;
  priceCurrency: Currency;
  area: number;
  description?: string;
  coverImage?: string;
  images?: PropertyImage[];
  lat?: number;
  lon?: number;
  brokers?: BrokerSummary[];
  // Project-specific (vlastní vrstva nad Nemovizorem)
  isProject?: boolean;
  isNewBuild?: boolean;
  condition?: string;
  developer?: string;
  phase?: "planning" | "construction" | "selling" | "completed";
  unitCount?: number;
  availableUnits?: number;
  completionDate?: string;
}

export interface PropertyDetail extends PropertyListItem {
  images: PropertyImage[];
  features?: string[];
  yearBuilt?: number;
  floor?: string;
  energyClass?: string;
  rooms?: string;
  // Project-specific
  units?: PropertyListItem[];
  documents?: { name: string; url: string }[];
  videoTour?: string;
  matterportUrl?: string;
}

export interface SearchParams {
  listingType?: ListingType;
  category?: Category[];
  subtype?: string[];
  city?: string;
  country?: string[];
  priceMin?: number;
  priceMax?: number;
  areaMin?: number;
  areaMax?: number;
  newBuildOnly?: boolean;
  page?: number;
  limit?: number;
  sort?: SortOption;
  // Map bbox
  swLat?: number;
  swLon?: number;
  neLat?: number;
  neLon?: number;
}

export interface SearchResponse {
  items: PropertyListItem[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface FilterCount {
  value: string;
  count: number;
}

export interface FilterOptions {
  categories: FilterCount[];
  cities: FilterCount[];
  subtypes: FilterCount[];
  listingTypes: FilterCount[];
  countries: FilterCount[];
  priceRange: { min: number; max: number };
  areaRange: { min: number; max: number };
}

export interface MapPoint {
  id: string;
  slug: string;
  lat: number;
  lon: number;
  price: number;
  priceCurrency: Currency;
  category: Category;
  listingType: ListingType;
}

export interface ValuationRequest {
  category: Category;
  city: string;
  area: number;
  email: string;
  name?: string;
  phone?: string;
  street?: string;
  zip?: string;
  yearBuilt?: number;
  condition?: string;
  roomsLabel?: string;
}

export interface ValuationResponse {
  id: string;
  estimateMin: number;
  estimateMax: number;
  currency: Currency;
  status: "pending" | "ready" | "failed";
  pdfUrl?: string;
}
