"use client";

import React, { useState } from "react";
import { Modal } from "@/components/common/Modal";
import { Review, RatingCategoryScores, RatingDistribution, ReviewFilterTag } from "@/types/listing";
import { LaurelWreathBadge } from "@/components/common/Icons";
import {
  Search,
  Star,
  Sparkles,
  CheckCircle,
  Key,
  MessageCircle,
  MapPin,
  Tag,
} from "lucide-react";

interface ReviewsModalProps {
  isOpen: boolean;
  onClose: () => void;
  reviews: Review[];
  rating: {
    score: number;
    reviewCount: number;
    categories: RatingCategoryScores;
    distribution: RatingDistribution;
  };
  filterTags: ReviewFilterTag[];
}

export const ReviewsModal: React.FC<ReviewsModalProps> = ({
  isOpen,
  onClose,
  reviews,
  rating,
  filterTags,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filteredReviews = reviews.filter((r) => {
    const matchesSearch =
      searchTerm.trim() === "" ||
      r.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.authorName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTag =
      activeTag === null ||
      r.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase());

    return matchesSearch && matchesTag;
  });

  const categoryIcons = {
    cleanliness: <Sparkles className="w-4 h-4 text-gray-700" />,
    accuracy: <CheckCircle className="w-4 h-4 text-gray-700" />,
    checkIn: <Key className="w-4 h-4 text-gray-700" />,
    communication: <MessageCircle className="w-4 h-4 text-gray-700" />,
    location: <MapPin className="w-4 h-4 text-gray-700" />,
    value: <Tag className="w-4 h-4 text-gray-700" />,
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Reviews" maxWidth="5xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Summary & Ratings (Desktop sticky) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="text-center pb-6 border-b border-gray-100">
            <LaurelWreathBadge rating={rating.score} size="md" />
            <h3 className="font-bold text-lg text-gray-900 mt-2">Guest favourite</h3>
            <p className="text-xs text-gray-500 mt-1">
              One of the most loved homes on Airbnb, based on {rating.reviewCount} ratings and reviews
            </p>
          </div>

          {/* Star Histogram */}
          <div className="space-y-1.5 pb-6 border-b border-gray-100">
            <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
              Overall rating
            </h4>
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = rating.distribution[stars as keyof RatingDistribution] || 0;
              const percent = (count / rating.reviewCount) * 100;

              return (
                <div key={stars} className="flex items-center gap-2.5 text-xs text-gray-600">
                  <span className="w-2 font-bold text-gray-700">{stars}</span>
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gray-900 rounded-full"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="w-4 text-right text-gray-400 font-medium">{count}</span>
                </div>
              );
            })}
          </div>

          {/* 6 Category Scores */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-3">
              Sub-category scores
            </h4>
            {Object.entries(rating.categories).map(([key, score]) => (
              <div key={key} className="flex items-center justify-between text-xs py-1">
                <div className="flex items-center gap-2 text-gray-700 capitalize">
                  {categoryIcons[key as keyof typeof categoryIcons]}
                  <span>{key.replace(/([A-Z])/g, " $1")}</span>
                </div>
                <span className="font-bold text-gray-900">{score.toFixed(1)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Search, Tag Filters, and Reviews List */}
        <div className="lg:col-span-8 space-y-6">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search reviews..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-300 focus:outline-none focus:border-black text-sm transition-colors"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 pb-2">
            <button
              onClick={() => setActiveTag(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                activeTag === null
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All ({reviews.length})
            </button>
            {filterTags.map((tag) => (
              <button
                key={tag.label}
                onClick={() => setActiveTag(activeTag === tag.label ? null : tag.label)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  activeTag === tag.label
                    ? "bg-gray-900 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {tag.label} ({tag.count})
              </button>
            ))}
          </div>

          {/* Reviews List */}
          <div className="space-y-6 divide-y divide-gray-100">
            {filteredReviews.map((r, idx) => (
              <div key={r.id} className={idx > 0 ? "pt-6" : ""}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-sm text-gray-700">
                    {r.authorName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">{r.authorName}</h4>
                    <p className="text-xs text-gray-500">{r.tenure}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <div className="flex text-amber-500">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">· {r.relativeDate}</span>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed">{r.text}</p>

                {r.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {r.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-gray-100 text-[10px] font-medium text-gray-600"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {filteredReviews.length === 0 && (
              <div className="text-center py-12 text-gray-500 text-sm">
                No reviews found matching &quot;{searchTerm}&quot;
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};
