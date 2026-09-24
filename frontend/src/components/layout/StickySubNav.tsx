"use client";

import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";

interface StickySubNavProps {
  priceText: string;
  ratingScore: number;
  reviewsCount: number;
  onReserveClick: () => void;
  isVisible?: boolean;
}

export const StickySubNav: React.FC<StickySubNavProps> = ({
  priceText,
  ratingScore,
  reviewsCount,
  onReserveClick,
  isVisible = false,
}) => {
  const [activeSection, setActiveSection] = useState("photos");

  useEffect(() => {
    const handleScroll = () => {
      // Check section positions for scroll-spy
      const sections = ["photos", "amenities", "reviews", "location"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      if (id === "photos") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const topOffset = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: topOffset, behavior: "smooth" });
      }
    }
  };

  if (!isVisible) return null;

  return (
    <div className="sticky top-0 z-30 bg-white border-b border-gray-200 hidden md:block transition-all duration-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-10 md:px-14 flex items-center justify-between h-16">
        {/* Navigation Tabs */}
        <nav className="flex items-center gap-8 h-full text-sm font-semibold">
          {[
            { id: "photos", label: "Photos" },
            { id: "amenities", label: "Amenities" },
            { id: "reviews", label: "Reviews" },
            { id: "location", label: "Location" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => scrollToSection(tab.id)}
              className={`h-full border-b-2 flex items-center transition-colors cursor-pointer ${
                activeSection === tab.id
                  ? "border-[#222222] text-[#222222]"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Right: Mini Price & Reserve CTA */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-sm font-bold text-[#222222]">{priceText}</div>
            <div className="flex items-center justify-end gap-1 text-xs text-gray-500">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-gray-800">{ratingScore.toFixed(2)}</span>
              <span>· {reviewsCount} reviews</span>
            </div>
          </div>

          <button
            onClick={onReserveClick}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#E61E4D] via-[#E31C5F] to-[#D70466] hover:opacity-95 text-white font-semibold text-sm shadow-sm cursor-pointer transition-transform active:scale-95"
            style={{ borderRadius: "9999px" }}
          >
            Reserve
          </button>
        </div>
      </div>
    </div>
  );
};
