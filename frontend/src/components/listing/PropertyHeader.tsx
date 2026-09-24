"use client";

import React from "react";
import { Share, Heart } from "lucide-react";

interface PropertyHeaderProps {
  title: string;
  propertyType?: string;
  capacitySummary?: string;
  isSaved: boolean;
  onToggleSave: () => void;
  onShare: () => void;
}

export const PropertyHeader: React.FC<PropertyHeaderProps> = ({
  title,
  propertyType,
  capacitySummary,
  isSaved,
  onToggleSave,
  onShare,
}) => {
  return (
    <section className="pt-6 pb-2">
      {/* Title & Actions Row */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <h1 className="text-[22px] sm:text-[26px] md:text-[28px] font-semibold tracking-tight text-[#222222] leading-tight">
            {title}
          </h1>
          {(propertyType || capacitySummary) && (
            <p className="text-[14px] sm:text-[15px] text-[#222222] font-normal mt-1 text-gray-700">
              {propertyType ? `${propertyType} · ` : ""}{capacitySummary}
            </p>
          )}
        </div>

        {/* Share & Save Action Buttons */}
        <div className="flex items-center gap-3 shrink-0 text-sm font-semibold">
          <button
            onClick={onShare}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-800 cursor-pointer underline underline-offset-2"
            aria-label="Share this listing"
          >
            <Share className="w-4 h-4 stroke-[2]" />
            <span>Share</span>
          </button>

          <button
            onClick={onToggleSave}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-800 cursor-pointer underline underline-offset-2 group"
            aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
          >
            <Heart
              className={`w-4 h-4 transition-transform duration-200 group-active:scale-125 ${
                isSaved
                  ? "fill-[#FF385C] text-[#FF385C]"
                  : "text-gray-800"
              }`}
            />
            <span>{isSaved ? "Saved" : "Save"}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
