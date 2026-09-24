import React from "react";
import { Star } from "lucide-react";

interface GuestFavouriteBannerProps {
  score: number;
  reviewCount: number;
  badgeText: string;
}

export const GuestFavouriteBanner: React.FC<GuestFavouriteBannerProps> = ({
  score,
  reviewCount,
  badgeText,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl border border-gray-200 bg-white my-6 shadow-2xs">
      {/* Left: Star Medal Badge with Guest favourite label */}
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="w-10 h-10 rounded-full bg-amber-50 border border-amber-200/80 flex items-center justify-center shrink-0 shadow-2xs">
          <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
        </div>
        <div>
          <div className="font-bold text-sm sm:text-base text-[#222222] leading-tight">
            Guest favourite
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-snug mt-0.5">
            {badgeText}
          </p>
        </div>
      </div>

      {/* Right: Score & Stars & Reviews */}
      <div className="w-full sm:w-auto flex items-center justify-around sm:justify-start gap-4 sm:gap-6 border-t sm:border-t-0 sm:border-l border-gray-200 pt-3 sm:pt-0 sm:pl-6 shrink-0">
        <div className="text-center">
          <div className="text-base sm:text-lg font-extrabold text-[#222222]">{score.toFixed(2)}</div>
          <div className="flex text-amber-500 justify-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-2.5 h-2.5 fill-current" />
            ))}
          </div>
        </div>

        <div className="w-px h-8 bg-gray-200" />

        <div className="text-center">
          <div className="text-base sm:text-lg font-extrabold text-[#222222] underline cursor-pointer">
            {reviewCount}
          </div>
          <div className="text-[11px] text-gray-500 font-medium">Reviews</div>
        </div>
      </div>
    </div>
  );
};
