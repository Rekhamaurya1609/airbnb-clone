"use client";

import { useEffect, useState, useCallback } from "react";
import { api } from "@/lib/api";
import { Listing, PriceCalculation } from "@/types/listing";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { ErrorMessage } from "@/components/common/ErrorMessage";

// Layout components
import { Navbar } from "@/components/layout/Navbar";
import { StickySubNav } from "@/components/layout/StickySubNav";
import { MobileReservationBar } from "@/components/layout/MobileReservationBar";

// Listing detail components
import { PropertyHeader } from "@/components/listing/PropertyHeader";
import { HeroPhotoGrid } from "@/components/listing/HeroPhotoGrid";
import { PromoBanner } from "@/components/listing/PromoBanner";
import { GuestFavouriteBanner } from "@/components/listing/GuestFavouriteBanner";
import { HostRow } from "@/components/listing/HostRow";
import { FeatureHighlights } from "@/components/listing/FeatureHighlights";
import { PropertyDescription } from "@/components/listing/PropertyDescription";
import { SleepingArrangements } from "@/components/listing/SleepingArrangements";
import { AmenitiesSection } from "@/components/listing/AmenitiesSection";
import { CalendarSection } from "@/components/listing/CalendarSection";
import { ReviewsSection } from "@/components/listing/ReviewsSection";
import { LocationSection } from "@/components/listing/LocationSection";
import { HostProfileSection } from "@/components/listing/HostProfileSection";
import { ThingsToKnowSection } from "@/components/listing/ThingsToKnowSection";
import { NearbyStaysSection } from "@/components/listing/NearbyStaysSection";

// Booking component
import { StickyBookingCard } from "@/components/booking/StickyBookingCard";

// Modals
import { GalleryModal } from "@/components/modals/GalleryModal";
import { AmenitiesModal } from "@/components/modals/AmenitiesModal";
import { ReviewsModal } from "@/components/modals/ReviewsModal";
import { ShareModal } from "@/components/modals/ShareModal";
import { CheckoutModal } from "@/components/modals/CheckoutModal";

import { initialListing } from "@/data/initialListing";

export default function AirbnbPropertyDetailPage() {
  const [property, setProperty] = useState<Listing>(initialListing);
  const [loading] = useState(false);
  const [error] = useState<string | null>(null);

  // Booking & Calendar synchronization state
  const [checkInDate, setCheckInDate] = useState("10/18/2026");
  const [checkOutDate, setCheckOutDate] = useState("10/23/2026");
  const [nights, setNights] = useState(5);
  const [guestsCount, setGuestsCount] = useState(2);
  const [isPromoClaimed, setIsPromoClaimed] = useState(false);
  const [priceCalculation, setPriceCalculation] = useState<PriceCalculation>({
    nights: 5,
    guests: 2,
    basePricePerNight: 5199,
    subtotal: 25995,
    cleaningFee: 1200,
    serviceFee: 1304,
    discountClaimed: false,
    discountAmount: 0,
    total: 28499,
    currency: "₹",
  });

  // Wishlist toggle state
  const [isSaved, setIsSaved] = useState(false);

  // Modals state
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isAmenitiesOpen, setIsAmenitiesOpen] = useState(false);
  const [isReviewsOpen, setIsReviewsOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Synchronize data from Express REST API
  const fetchPropertyData = useCallback(async () => {
    try {
      const propData = await api.getProperty();
      if (propData) {
        setProperty(propData);
      }

      const initialPrice = await api.calculatePrice({
        nights: 5,
        guests: 2,
        discountClaimed: false,
      });
      if (initialPrice) {
        setPriceCalculation(initialPrice);
      }

      if (typeof window !== "undefined") {
        const saved = localStorage.getItem(`saved_${propData?.id || initialListing.id}`);
        if (saved === "true") setIsSaved(true);
      }
    } catch (err: unknown) {
      console.warn("Backend API sync warning (using cached data):", err);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchPropertyData();
  }, [fetchPropertyData]);

  // Update dynamic price whenever nights, guests or promo changes
  const updatePrice = async (numNights: number, numGuests: number, promo: boolean) => {
    try {
      const calc = await api.calculatePrice({
        nights: numNights,
        guests: numGuests,
        discountClaimed: promo,
      });
      setPriceCalculation(calc);
    } catch (err) {
      console.error("Price recalculation error:", err);
    }
  };

  const handleDatesChange = (checkIn: string, checkOut: string, numNights: number) => {
    setCheckInDate(checkIn);
    setCheckOutDate(checkOut);
    setNights(numNights);
    updatePrice(numNights, guestsCount, isPromoClaimed);
  };

  const handleClearDates = () => {
    setCheckInDate("10/18/2026");
    setCheckOutDate("10/23/2026");
    setNights(5);
    updatePrice(5, guestsCount, isPromoClaimed);
  };

  const handleGuestsChange = (count: number) => {
    setGuestsCount(count);
    updatePrice(nights, count, isPromoClaimed);
  };

  const handleTogglePromo = () => {
    const nextPromo = !isPromoClaimed;
    setIsPromoClaimed(nextPromo);
    updatePrice(nights, guestsCount, nextPromo);
  };

  const handleToggleSave = () => {
    if (!property) return;
    const nextSaved = !isSaved;
    setIsSaved(nextSaved);
    if (typeof window !== "undefined") {
      localStorage.setItem(`saved_${property.id}`, String(nextSaved));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <LoadingSpinner size="lg" label="Loading Airbnb stay in Candolim, Goa..." />
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white p-6">
        <ErrorMessage
          title="Could not load property"
          message={error || "Please check that the backend server is running on port 5000."}
          onRetry={fetchPropertyData}
        />
      </div>
    );
  }

  // Track whether hero photo grid is visible or scrolled past
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    if (loading || !property) return;

    const heroEl = document.getElementById("photos");
    if (!heroEl) return;

    // Use IntersectionObserver on the hero/gallery section
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Hero is scrolled past once its bottom reaches top threshold (<= 70px)
        const isPast = !entry.isIntersecting && entry.boundingClientRect.bottom <= 70;
        setIsPastHero(isPast);
      },
      {
        threshold: [0, 0.05, 0.1, 0.5, 1],
      }
    );

    observer.observe(heroEl);

    // Synchronous scroll listener for immediate frame-perfect response
    const handleScroll = () => {
      const rect = heroEl.getBoundingClientRect();
      const isPast = rect.bottom <= 70;
      setIsPastHero(isPast);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [loading, property]);

  const formattedPriceString = priceCalculation
    ? `${priceCalculation.currency}${priceCalculation.total.toLocaleString()} for ${nights} nights`
    : `₹28,499 for 5 nights`;

  const dateRangeSummary = `${checkInDate.split("/")[1]}–${checkOutDate.split("/")[1]} Oct`;

  return (
    <div className="min-h-screen bg-white text-[#222222] font-sans antialiased selection:bg-[#FF385C]/20 selection:text-[#FF385C]">
      {/* 1. Global Navigation Header (Normal document flow - naturally scrolls away) */}
      <Navbar
        onShare={() => setIsShareOpen(true)}
        isSaved={isSaved}
        onToggleSave={handleToggleSave}
      />

      {/* 2. Secondary Sticky Listing Sub-Nav (Becomes sticky once hero is completely scrolled past) */}
      <StickySubNav
        isVisible={isPastHero}
        priceText={formattedPriceString}
        ratingScore={property.rating.score}
        reviewsCount={property.rating.reviewCount}
        onReserveClick={() => setIsCheckoutOpen(true)}
      />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-10 md:px-14 pb-8">
        {/* 3. Property Title Header */}
        <PropertyHeader
          title={property.title}
          propertyType={property.propertyType}
          capacitySummary={property.capacity.summary}
          isSaved={isSaved}
          onToggleSave={handleToggleSave}
          onShare={() => setIsShareOpen(true)}
        />

        {/* 4. 5-Image Mosaic Hero Grid */}
        <HeroPhotoGrid
          images={property.images}
          title={property.title}
          onShowAllPhotos={() => setIsGalleryOpen(true)}
        />

        {/* 5. Main 2-Column Property Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_384px] gap-12 mt-8">
          {/* Left Column: Property Details & Reviews */}
          <div className="min-w-0 max-w-[695px] space-y-6">
            {/* Promo Discount Claim Banner */}
            <PromoBanner
              isClaimed={isPromoClaimed}
              onToggleClaim={handleTogglePromo}
            />

            {/* Guest Favourite Star Badge */}
            <GuestFavouriteBanner
              score={property.rating.score}
              reviewCount={property.rating.reviewCount}
              badgeText={property.rating.badgeText}
            />

            {/* Host Overview Row */}
            <HostRow host={property.host} />

            {/* 3 Feature Highlights (Outdoor, Cooling, Self Check-in) */}
            <FeatureHighlights />

            {/* Translation notice & Property Description */}
            <PropertyDescription description={property.description} />

            {/* "Where you'll sleep" 2 room cards */}
            <SleepingArrangements spaces={property.sleepingSpaces} />

            {/* "What this place offers" Top 10 Amenities */}
            <AmenitiesSection
              topAmenities={property.amenities.topAmenities}
              totalCount={property.amenities.totalCount}
              onShowAll={() => setIsAmenitiesOpen(true)}
            />

            {/* Dual-Month Interactive Availability Calendar */}
            <CalendarSection
              checkInDate={checkInDate}
              checkOutDate={checkOutDate}
              nights={nights}
              onDatesChange={handleDatesChange}
              onClearDates={handleClearDates}
            />
          </div>

          {/* Right Column: Sticky Booking Box (Desktop) */}
          <div className="hidden lg:block relative w-[384px]">
            <aside className="sidebar sticky top-[136px] self-start w-full max-w-sm ml-auto">
              <StickyBookingCard
                priceText={formattedPriceString}
                checkInDate={checkInDate}
                checkOutDate={checkOutDate}
                freeCancellationDate={property.pricing.freeCancellationDate}
                calculation={priceCalculation}
                guestsCount={guestsCount}
                onGuestsChange={handleGuestsChange}
                onReserveClick={() => setIsCheckoutOpen(true)}
                isPromoClaimed={isPromoClaimed}
                onTogglePromo={handleTogglePromo}
              />
            </aside>
          </div>
        </div>

        {/* 6. Comprehensive Reviews & Ratings Section (Full Width) */}
        <ReviewsSection
          score={property.rating.score}
          reviewCount={property.rating.reviewCount}
          categories={property.rating.categories}
          distribution={property.rating.distribution}
          filterTags={property.reviewFilterTags}
          reviews={property.reviews}
          onShowAllReviews={() => setIsReviewsOpen(true)}
        />

        {/* 7. "Where you'll be" Interactive Map Canvas (Full Width) */}
        <LocationSection
          locationSummary={property.location.addressSummary}
          neighbourhoodHighlights={property.location.neighbourhoodHighlights}
        />

        {/* 8. "Meet your host" Rich Host Card (Full Width) */}
        <HostProfileSection host={property.host} />

        {/* 9. "Things to know" 3 Columns (Full Width) */}
        <ThingsToKnowSection thingsToKnow={property.thingsToKnow} />

        {/* 10. "More stays nearby" 5 Property Cards Row (Full Width) */}
        <NearbyStaysSection stays={property.nearbyStays} />
      </div>

      {/* Mobile Sticky Bottom Reservation Bar (< 768px) */}
      <MobileReservationBar
        priceText={formattedPriceString}
        dateRangeText={dateRangeSummary}
        onReserveClick={() => setIsCheckoutOpen(true)}
      />

      {/* Modals & Overlays */}
      <GalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        images={property.images}
        title={property.title}
      />

      <AmenitiesModal
        isOpen={isAmenitiesOpen}
        onClose={() => setIsAmenitiesOpen(false)}
        categories={property.amenities.categories}
        totalCount={property.amenities.totalCount}
      />

      <ReviewsModal
        isOpen={isReviewsOpen}
        onClose={() => setIsReviewsOpen(false)}
        reviews={property.reviews}
        rating={property.rating}
        filterTags={property.reviewFilterTags}
      />

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={property.title}
        thumbnailUrl={property.images[0]?.url || ""}
        rating={property.rating.score}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        title={property.title}
        checkInDate={checkInDate}
        checkOutDate={checkOutDate}
        guestsCount={guestsCount}
        calculation={priceCalculation}
      />
    </div>
  );
}
