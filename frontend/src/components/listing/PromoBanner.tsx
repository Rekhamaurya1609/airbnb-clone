"use client";

import React from "react";
import { Tag } from "lucide-react";

interface PromoBannerProps {
  isClaimed: boolean;
  onToggleClaim: () => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({
  isClaimed,
  onToggleClaim,
}) => {
  return (
    <div className="flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-[#F2FBF7] border border-[#D1F2E2] shadow-2xs">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#008A05]/10 text-[#008A05] flex items-center justify-center shrink-0">
          <Tag className="w-4 h-4 fill-[#008A05] text-[#008A05]" />
        </div>
        <div className="text-left">
          <div className="text-xs sm:text-sm font-semibold text-[#222222] leading-tight">
            Get 10% off your next stay.
          </div>
          <button
            onClick={onToggleClaim}
            className="text-xs text-gray-700 underline underline-offset-2 hover:text-black cursor-pointer leading-tight mt-0.5"
          >
            Terms apply
          </button>
        </div>
      </div>

      <button
        onClick={onToggleClaim}
        className={`px-4 py-1.5 rounded-lg font-semibold text-xs transition-colors cursor-pointer shrink-0 ${
          isClaimed
            ? "bg-[#008A05] text-white shadow-xs"
            : "bg-white text-gray-900 border border-gray-900 hover:bg-gray-50"
        }`}
      >
        {isClaimed ? "Applied ✓" : "Claim"}
      </button>
    </div>
  );
};
