"use client";

import React, { useRef, useState, useEffect } from "react";
import { NearbyStay } from "@/types/listing";
import { ChevronLeft, ChevronRight, Star, Heart } from "lucide-react";

interface NearbyStaysSectionProps {
  stays: NearbyStay[];
}

const referenceStays: NearbyStay[] = [
  {
    id: "nearby-1",
    title: "Luxury Beachfront Suite in Candolim",
    type: "Apartment in Candolim",
    rating: 4.92,
    pricePerNight: 6400,
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "nearby-2",
    title: "Modern Villa with Private Plunge Pool",
    type: "Villa in Candolim",
    rating: 4.88,
    pricePerNight: 9800,
    imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "nearby-3",
    title: "Chic 1BHK near Candolim Beach",
    type: "Condo in Candolim",
    rating: 4.96,
    pricePerNight: 4900,
    imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "nearby-4",
    title: "Heritage Portuguese Garden Cottage",
    type: "Cottage in Candolim",
    rating: 4.91,
    pricePerNight: 5600,
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "nearby-5",
    title: "Sunlit Studio with Balcony & Pool",
    type: "Studio in Candolim",
    rating: 4.89,
    pricePerNight: 3850,
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "nearby-6",
    title: "Coastal Sunset Penthouse with Terrace",
    type: "Penthouse in Candolim",
    rating: 4.95,
    pricePerNight: 8200,
    imageUrl: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "nearby-7",
    title: "Private Pool Villa near Sinquerim",
    type: "Villa in Candolim",
    rating: 4.93,
    pricePerNight: 11500,
    imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "nearby-8",
    title: "Serene Palm Grove 1BHK Retreat",
    type: "Apartment in Candolim",
    rating: 4.87,
    pricePerNight: 4400,
    imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "nearby-9",
    title: "Bohemian Loft with Pool View",
    type: "Loft in Candolim",
    rating: 4.90,
    pricePerNight: 5200,
    imageUrl: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "nearby-10",
    title: "Luxury Sea Breeze Haven",
    type: "Apartment in Candolim",
    rating: 4.94,
    pricePerNight: 7100,
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
  },
];

export const NearbyStaysSection: React.FC<NearbyStaysSectionProps> = ({ stays }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [likedStays, setLikedStays] = useState<Record<string, boolean>>({});
  const [currentPage, setCurrentPage] = useState(1);

  // Combine supplied stays with reference stays to ensure 10 cards (exactly 2 sets of 5 on desktop)
  const displayStays =
    stays && stays.length >= 10
      ? stays
      : stays && stays.length > 0
      ? [...stays, ...referenceStays.slice(stays.length)]
      : referenceStays;

  const totalPages = Math.max(1, Math.ceil(displayStays.length / 5));

  const updateScrollState = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const page = Math.round(scrollLeft / Math.max(1, clientWidth)) + 1;
      const clampedPage = Math.min(Math.max(1, page), totalPages);
      setCurrentPage(clampedPage);
    }
  };

  useEffect(() => {
    updateScrollState();
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener("scroll", updateScrollState, { passive: true });
      window.addEventListener("resize", updateScrollState);
      return () => {
        el.removeEventListener("scroll", updateScrollState);
        window.removeEventListener("resize", updateScrollState);
      };
    }
  }, [displayStays.length, totalPages]);

  const goToPage = (page: number) => {
    if (scrollContainerRef.current) {
      const targetScroll = (page - 1) * scrollContainerRef.current.clientWidth;
      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
      setCurrentPage(page);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedStays((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="pt-10 pb-0 w-full overflow-hidden">
      {/* Header with Title on Left & Carousel Controls (1 / 2  [ ← ] [ → ]) at Top-Right */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl sm:text-[22px] font-bold text-[#222222]">
          More stays nearby
        </h3>

        {/* Carousel Controls: "1 / 2" Indicator BEFORE the Two Circular Arrow Buttons */}
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold text-[#222222] select-none tracking-wide">
            {currentPage} / {totalPages}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentPage <= 1}
              className={`w-8 h-8 rounded-full border bg-white flex items-center justify-center transition-all ${
                currentPage > 1
                  ? "border-gray-300 hover:border-black text-[#222222] hover:bg-gray-50 cursor-pointer shadow-xs active:scale-95"
                  : "border-gray-200 text-gray-300 opacity-35 cursor-not-allowed"
              }`}
              style={{ borderRadius: "9999px" }}
              aria-label="Previous stays"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2]" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentPage >= totalPages}
              className={`w-8 h-8 rounded-full border bg-white flex items-center justify-center transition-all ${
                currentPage < totalPages
                  ? "border-gray-300 hover:border-black text-[#222222] hover:bg-gray-50 cursor-pointer shadow-xs active:scale-95"
                  : "border-gray-200 text-gray-300 opacity-35 cursor-not-allowed"
              }`}
              style={{ borderRadius: "9999px" }}
              aria-label="Next stays"
            >
              <ChevronRight className="w-4 h-4 stroke-[2]" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Carousel Track: 5 Property Cards at a time on desktop with smooth sliding */}
      <div
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory scroll-smooth"
      >
        {displayStays.map((stay) => {
          const isLiked = likedStays[stay.id];
          return (
            <div
              key={stay.id}
              className="w-[240px] min-w-[240px] lg:w-[calc((100%-64px)/5)] lg:min-w-[calc((100%-64px)/5)] flex-shrink-0 snap-start group cursor-pointer"
            >
              {/* Image Thumbnail with Heart save button */}
              <div className="relative rounded-2xl overflow-hidden aspect-square bg-gray-100 mb-3">
                <img
                  src={stay.imageUrl}
                  alt={stay.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=600&q=80";
                  }}
                />
                <button
                  onClick={(e) => toggleLike(stay.id, e)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform drop-shadow-md cursor-pointer"
                  aria-label="Save to wishlist"
                >
                  <Heart
                    className={`w-5 h-5 transition-colors ${
                      isLiked
                        ? "fill-[#FF385C] text-[#FF385C] stroke-[#FF385C]"
                        : "fill-black/30 stroke-white stroke-[2]"
                    }`}
                  />
                </button>
              </div>

              {/* Info */}
              <div className="space-y-0.5">
                {/* 1. Property Name + Rating */}
                <div className="flex items-center justify-between gap-2 text-sm leading-snug">
                  <span className="font-semibold text-[#222222] truncate min-w-0" title={stay.type}>
                    {stay.type}
                  </span>
                  <span className="flex items-center gap-1 text-sm font-semibold text-[#222222] shrink-0 whitespace-nowrap">
                    <Star className="w-3.5 h-3.5 fill-[#FFB400] text-[#FFB400] shrink-0" />
                    <span>{stay.rating.toFixed(2)}</span>
                  </span>
                </div>

                {/* 2. Description */}
                <p className="text-xs text-[#717171] truncate leading-normal" title={stay.title}>
                  {stay.title}
                </p>

                {/* 3. Price */}
                <p className="text-sm pt-0.5 text-[#222222]">
                  <span className="font-semibold">₹{stay.pricePerNight.toLocaleString()}</span>{" "}
                  <span className="font-normal">night</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
