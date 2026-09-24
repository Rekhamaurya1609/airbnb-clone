import {
  Listing,
  ApiResponse,
  PriceCalculation,
  Host,
  NearbyStay,
  ReviewsResponseData,
  AmenitiesResponseData,
} from "@/types/listing";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);

      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          ...options?.headers,
        },
        // Cache revalidation for App Router
        next: { revalidate: 60 },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData?.error?.message ||
            `API Request failed with status ${response.status}: ${response.statusText}`
        );
      }

      const json: ApiResponse<T> = await response.json();
      return json.data;
    } catch (error: unknown) {
      if (error instanceof Error && error.name === "AbortError") {
        throw new Error("API request timed out after 8 seconds");
      }
      throw error;
    }
  }

  /**
   * Health check to test backend availability
   */
  async checkHealth(): Promise<{ status: string; service: string; timestamp: string }> {
    return this.request<{ status: string; service: string; timestamp: string }>("/health");
  }

  /**
   * GET /api/property
   * Fetch complete property listing details
   */
  async getProperty(): Promise<Listing> {
    return this.request<Listing>("/property");
  }

  /**
   * GET /api/amenities
   * Fetch categorized amenities with optional category filter
   */
  async getAmenities(category?: string): Promise<AmenitiesResponseData> {
    const query = category ? `?category=${encodeURIComponent(category)}` : "";
    return this.request<AmenitiesResponseData>(`/amenities${query}`);
  }

  /**
   * GET /api/reviews
   * Fetch reviews with rating breakdown and optional tag/limit filter
   */
  async getReviews(params?: { tag?: string; limit?: number }): Promise<ReviewsResponseData> {
    const searchParams = new URLSearchParams();
    if (params?.tag) searchParams.set("tag", params.tag);
    if (params?.limit) searchParams.set("limit", String(params.limit));
    const query = searchParams.toString() ? `?${searchParams.toString()}` : "";
    return this.request<ReviewsResponseData>(`/reviews${query}`);
  }

  /**
   * GET /api/host
   * Fetch host profile, verification status, and co-hosts
   */
  async getHost(): Promise<Host> {
    return this.request<Host>("/host");
  }

  /**
   * GET /api/nearby-stays
   * Fetch recommended nearby stays
   */
  async getNearbyStays(): Promise<NearbyStay[]> {
    return this.request<NearbyStay[]>("/nearby-stays");
  }

  /**
   * Legacy listing endpoint (for backwards compatibility)
   */
  async getListing(id: string = "mirashya-ug10"): Promise<Listing> {
    return this.request<Listing>(`/listings/${id}`);
  }

  /**
   * Live price calculation endpoint
   */
  async calculatePrice(params: {
    nights?: number;
    guests?: number;
    discountClaimed?: boolean;
  }): Promise<PriceCalculation> {
    const query = new URLSearchParams({
      nights: String(params.nights ?? 5),
      guests: String(params.guests ?? 2),
      discountClaimed: String(Boolean(params.discountClaimed)),
    });

    return this.request<PriceCalculation>(`/listings/calculate-price?${query.toString()}`);
  }
}

export const api = new ApiClient(API_BASE_URL);
