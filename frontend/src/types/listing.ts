export interface Location {
  city: string;
  region: string;
  country: string;
  addressSummary: string;
  lat: number;
  lng: number;
  neighbourhoodHighlights: string;
}

export interface Capacity {
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  summary: string;
}

export interface RatingCategoryScores {
  cleanliness: number;
  accuracy: number;
  checkIn: number;
  communication: number;
  location: number;
  value: number;
}

export interface RatingDistribution {
  5: number;
  4: number;
  3: number;
  2: number;
  1: number;
}

export interface Rating {
  score: number;
  reviewCount: number;
  isGuestFavourite: boolean;
  badgeText: string;
  categories: RatingCategoryScores;
  distribution: RatingDistribution;
}

export interface Pricing {
  currency: string;
  currencyCode: string;
  basePricePerNight: number;
  defaultNights: number;
  cleaningFee: number;
  serviceFee: number;
  discountPercent: number;
  freeCancellationDate: string;
  checkInDate: string;
  checkOutDate: string;
}

export interface HostTrivia {
  icon: string;
  text: string;
}

export interface CoHost {
  name: string;
  avatar: string;
}

export interface Host {
  name: string;
  avatar: string;
  yearsHosting: number;
  reviewsCount: number;
  rating: number;
  isVerified: boolean;
  responseRate: string;
  responseTime: string;
  trivia: HostTrivia[];
  coHosts: CoHost[];
}

export interface Highlight {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ListingDescription {
  intro: string;
  body: string;
  full: string;
}

export interface ListingImage {
  id: string;
  url: string;
  caption: string;
  category: "Living room" | "Jacuzzi" | "Bedroom" | "Exterior" | "Balcony" | string;
}

export interface SleepingSpace {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface TopAmenity {
  id: string;
  name: string;
  icon: string;
  available: boolean;
  note?: string;
}

export interface AmenityItem {
  name: string;
  available: boolean;
  note?: string;
}

export interface AmenityCategory {
  categoryName: string;
  items: AmenityItem[];
}

export interface Amenities {
  topAmenities: TopAmenity[];
  totalCount: number;
  categories: AmenityCategory[];
}

export interface Review {
  id: string;
  authorName: string;
  authorAvatar: string;
  tenure: string;
  rating: number;
  relativeDate: string;
  text: string;
  tags: string[];
}

export interface ReviewFilterTag {
  label: string;
  count: number;
}

export interface ThingsToKnow {
  cancellationPolicy: {
    title: string;
    summary: string;
    detail: string;
  };
  houseRules: {
    title: string;
    rules: string[];
  };
  safetyAndProperty: {
    title: string;
    items: string[];
  };
}

export interface NearbyStay {
  id: string;
  title: string;
  type: string;
  rating: number;
  pricePerNight: number;
  imageUrl: string;
}

export interface Listing {
  id: string;
  title: string;
  propertyType: string;
  location: Location;
  capacity: Capacity;
  rating: Rating;
  pricing: Pricing;
  host: Host;
  highlights: Highlight[];
  description: ListingDescription;
  images: ListingImage[];
  sleepingSpaces: SleepingSpace[];
  amenities: Amenities;
  reviewsCount: number;
  reviews: Review[];
  reviewFilterTags: ReviewFilterTag[];
  thingsToKnow: ThingsToKnow;
  nearbyStays: NearbyStay[];
}

export interface PriceCalculation {
  nights: number;
  guests: number;
  basePricePerNight: number;
  subtotal: number;
  cleaningFee: number;
  serviceFee: number;
  discountClaimed: boolean;
  discountAmount: number;
  total: number;
  currency: string;
}

export interface ReviewsResponseData {
  totalCount: number;
  returnedCount: number;
  score: number;
  isGuestFavourite: boolean;
  badgeText: string;
  categories: RatingCategoryScores;
  distribution: RatingDistribution;
  filterTags: ReviewFilterTag[];
  reviews: Review[];
}

export interface AmenitiesResponseData {
  totalCount: number;
  topAmenities: TopAmenity[];
  categories: AmenityCategory[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: {
    message: string;
    statusCode?: number;
  };
}
