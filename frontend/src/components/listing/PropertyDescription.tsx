"use client";

import React, { useState } from "react";
import { ChevronRight } from "lucide-react";

interface PropertyDescriptionProps {
  description: {
    intro: string;
    body: string;
    full: string;
  };
}

export const PropertyDescription: React.FC<PropertyDescriptionProps> = ({
  description,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);

  return (
    <div className="py-7 border-b border-gray-200">
      {/* Translation notice banner */}
      <div className="mb-5 text-xs text-gray-500 flex items-center gap-1.5 bg-gray-50 p-3 rounded-xl border border-gray-100">
        <span>Some info has been automatically translated.</span>
        <button
          onClick={() => setShowOriginal(!showOriginal)}
          className="font-bold underline text-gray-900 cursor-pointer"
        >
          {showOriginal ? "Show translated" : "Show original"}
        </button>
      </div>

      {/* Description text */}
      <div className="text-sm md:text-[15px] text-[#222222] leading-relaxed space-y-3 font-normal">
        <p className="font-medium text-gray-900">{description.intro}</p>
        <p className={isExpanded ? "" : "line-clamp-3 text-gray-700"}>
          {isExpanded ? description.full : description.body}
        </p>
      </div>

      {/* Show more toggle */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-4 inline-flex items-center gap-1 font-semibold text-sm text-[#222222] underline underline-offset-4 cursor-pointer hover:text-black"
      >
        <span>{isExpanded ? "Show less" : "Show more"}</span>
        <ChevronRight className="w-4 h-4 mt-0.5" />
      </button>
    </div>
  );
};
