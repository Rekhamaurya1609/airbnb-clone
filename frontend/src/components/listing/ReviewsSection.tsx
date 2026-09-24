"use client";

import React, { useState } from "react";
import { Review, RatingCategoryScores, RatingDistribution, ReviewFilterTag } from "@/types/listing";
import { LaurelWreathBadge } from "@/components/common/Icons";
import {
  Sparkles,
  CheckCircle,
  Key,
  MessageCircle,
  MapPin,
  Tag,
  Star,
} from "lucide-react";

interface ReviewsSectionProps {
  score: number;
  reviewCount: number;
  categories: RatingCategoryScores;
  distribution: RatingDistribution;
  filterTags: ReviewFilterTag[];
  reviews: Review[];
  onShowAllReviews: () => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  score,
  reviewCount,
  categories,
  distribution,
  filterTags,
  reviews,
  onShowAllReviews,
}) => {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const categoryIcons = {
    cleanliness: <Sparkles className="w-6 h-6 text-[#222222]" />,
    accuracy: <CheckCircle className="w-6 h-6 text-[#222222]" />,
    checkIn: <Key className="w-6 h-6 text-[#222222]" />,
    communication: <MessageCircle className="w-6 h-6 text-[#222222]" />,
    location: <MapPin className="w-6 h-6 text-[#222222]" />,
    value: <Tag className="w-6 h-6 text-[#222222]" />,
  };

  const initialDisplayReviews = reviews.slice(0, 6);

  const displayedReviews = activeTag
    ? reviews.filter((r) => r.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase()))
    : initialDisplayReviews;

  return (
    <div id="reviews" className="py-10 border-b border-gray-200">
      {/* Giant Laurel Badge Header */}
      <div className="text-center pb-8 border-b border-gray-100">
        <LaurelWreathBadge rating={score} size="lg" />
        <h3 className="text-2xl font-bold text-[#222222] mt-3">Guest favourite</h3>
        <p className="text-sm text-gray-500 max-w-md mx-auto mt-1">
          This home is a guest favourite based on ratings, reviews and reliability
        </p>
        <button className="text-xs font-semibold text-[#222222] underline mt-2 hover:text-black cursor-pointer">
          How reviews work
        </button>
      </div>

      {/* Ratings Breakdown Grid: Overall Histogram + 6 Sub-Category Metrics */}
      <div className="py-8 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4 md:gap-0 border-b border-gray-100">
        {/* Overall Rating Histogram */}
        <div className="col-span-2 sm:col-span-1 space-y-1.5 pr-6 md:border-r border-gray-200 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-gray-700 mb-2.5">Overall rating</h4>
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = distribution[stars as keyof RatingDistribution] || 0;
              const pct = (count / reviewCount) * 100;
              return (
                <div key={stars} className="flex items-center gap-2.5 text-[11px] text-gray-600 my-1">
                  <span className="w-2 font-bold">{stars}</span>
                  <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#222222] rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 6 Category Score Columns */}
        {Object.entries(categories).map(([key, catScore]) => {
          const formattedLabel = key === "checkIn" ? "Check In" : key.charAt(0).toUpperCase() + key.slice(1);
          return (
            <div
              key={key}
              className="flex flex-col justify-between py-1 px-4 sm:px-5 md:border-r border-gray-200 last:border-r-0 min-h-[110px]"
            >
              <div>
                <p className="text-xs font-semibold text-gray-700 mb-1">
                  {formattedLabel}
                </p>
                <p className="text-lg font-bold text-[#222222]">{catScore.toFixed(1)}</p>
              </div>
              <div className="mt-4">
                {categoryIcons[key as keyof typeof categoryIcons]}
              </div>
            </div>
          );
        })}
      </div>

      {/* Review Topic Filter Pills */}
      <div className="py-6 flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTag(null)}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            activeTag === null
              ? "bg-[#222222] text-white shadow-xs"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          All ({reviewCount})
        </button>
        {filterTags.map((tag) => (
          <button
            key={tag.label}
            onClick={() => setActiveTag(activeTag === tag.label ? null : tag.label)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeTag === tag.label
                ? "bg-[#222222] text-white shadow-xs"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tag.label} {tag.count}
          </button>
        ))}
      </div>

      {/* 2-Column Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 my-4">
        {displayedReviews.map((r) => (
          <div key={r.id} className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-sm text-gray-700">
                {r.authorName.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#222222]">{r.authorName}</h4>
                <p className="text-xs text-gray-500">{r.tenure}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex text-amber-500">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs text-gray-500 font-medium">· {r.relativeDate}</span>
            </div>

            <p className="text-sm text-[#222222] leading-relaxed line-clamp-4">{r.text}</p>
          </div>
        ))}
      </div>

      {/* Show all 19 reviews button */}
      <div className="mt-8">
        <button
          onClick={onShowAllReviews}
          className="px-6 py-3 rounded-lg border border-gray-900 hover:bg-gray-50 text-[#222222] font-semibold text-sm transition-colors cursor-pointer"
        >
          Show all {reviewCount} reviews
        </button>
      </div>
    </div>
  );
};
