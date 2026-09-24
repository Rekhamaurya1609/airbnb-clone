"use client";

import React, { useState } from "react";
import { Plus, Minus, Navigation, ChevronRight } from "lucide-react";

interface LocationSectionProps {
  locationSummary: string;
  neighbourhoodHighlights: string;
}

export const LocationSection: React.FC<LocationSectionProps> = ({
  locationSummary,
  neighbourhoodHighlights,
}) => {
  const [zoomLevel, setZoomLevel] = useState(14);
  const [showFullHighlights, setShowFullHighlights] = useState(false);

  return (
    <div id="location" className="py-10 border-b border-gray-200">
      <h3 className="text-xl sm:text-[22px] font-bold text-[#222222] mb-1">
        Where you&apos;ll be
      </h3>
      <p className="text-sm text-gray-700 font-medium mb-6">
        {locationSummary}
      </p>

      {/* Styled Interactive Map Canvas */}
      <div className="relative w-full h-[400px] md:h-[460px] rounded-3xl overflow-hidden bg-[#E5E3DF] border border-gray-200 shadow-xs">
        {/* Map Vector Texture Graphics Representing Coastal Goa (Candolim/Sinquerim) */}
        <svg
          className="w-full h-full transition-transform duration-300 origin-center"
          style={{ transform: `scale(${1 + (zoomLevel - 14) * 0.08})` }}
          viewBox="0 0 1200 500"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Water Area (Arabian Sea on Left) */}
          <path
            d="M 0,0 L 260,0 Q 280,180 200,320 T 140,500 L 0,500 Z"
            fill="#C5E3F6"
          />
          <text x="50" y="240" fill="#75A4C4" fontSize="13" fontWeight="bold" letterSpacing="2">
            ARABIAN SEA
          </text>

          {/* Land Area */}
          <path
            d="M 260,0 Q 280,180 200,320 T 140,500 L 1200,500 L 1200,0 Z"
            fill="#F4F1EC"
          />

          {/* Beach Sands Strip */}
          <path
            d="M 255,0 Q 275,180 195,320 T 135,500"
            stroke="#E9DFD0"
            strokeWidth="14"
            fill="none"
          />
          <text x="210" y="160" fill="#B09F87" fontSize="11" fontWeight="600" transform="rotate(75 210 160)">
            Candolim Beach
          </text>

          {/* Secondary Roads */}
          <path
            d="M 280,40 Q 400,80 520,70 T 800,120"
            stroke="#FFFFFF"
            strokeWidth="6"
            fill="none"
          />
          <path
            d="M 380,0 L 370,500"
            stroke="#FFFFFF"
            strokeWidth="8"
            fill="none"
          />
          <path
            d="M 250,220 Q 450,200 680,240 T 1000,220"
            stroke="#FDE8B3"
            strokeWidth="7"
            fill="none"
          />
          <text x="440" y="210" fill="#A88B46" fontSize="10" fontWeight="600">
            Candolim - Calangute Main Rd
          </text>

          {/* Green Landmark Parks */}
          <circle cx="580" cy="160" r="45" fill="#D7E8CE" opacity="0.8" />
          <circle cx="330" cy="360" r="55" fill="#D7E8CE" opacity="0.8" />

          {/* Shaded Property Radius Circle */}
          <circle cx="480" cy="240" r="68" fill="#FF385C" fillOpacity="0.12" stroke="#FF385C" strokeWidth="1.5" strokeDasharray="4 3" />

          {/* Centered Property Home Pin */}
          <g transform="translate(480, 240)">
            <circle r="22" fill="#222222" stroke="#FFFFFF" strokeWidth="2.5" />
            <path d="M-9 3 L-9 -3 L0 -10 L9 -3 L9 3 Z M-4 3 L-4 -2 L4 -2 L4 3 Z" fill="#FFFFFF" />
          </g>
        </svg>

        {/* Map Zoom Controls */}
        <div className="absolute top-4 right-4 flex flex-col bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden divide-y divide-gray-100">
          <button
            onClick={() => setZoomLevel((z) => Math.min(z + 1, 18))}
            className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 text-gray-700 cursor-pointer transition-colors"
            aria-label="Zoom in"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoomLevel((z) => Math.max(z - 1, 10))}
            className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 text-gray-700 cursor-pointer transition-colors"
            aria-label="Zoom out"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>

        {/* Compass / Location Indicator on Top Left */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-lg shadow-sm border border-gray-200 text-xs font-semibold text-gray-800 flex items-center gap-1.5">
          <Navigation className="w-3.5 h-3.5 text-[#FF385C]" />
          <span>Candolim, Goa</span>
        </div>
      </div>

      {/* Subtext Footnote */}
      <p className="text-xs text-gray-500 mt-3 font-medium">
        Exact location will be provided after booking.
      </p>

      {/* Neighbourhood Highlights */}
      <div className="mt-8 pt-6 border-t border-gray-100 space-y-3">
        <h4 className="text-base font-bold text-[#222222]">
          Neighbourhood highlights
        </h4>
        <p className="text-sm text-gray-700 leading-relaxed max-w-3xl">
          {neighbourhoodHighlights}
          {showFullHighlights && (
            <span className="block mt-2 text-gray-600">
              Candolim is renowned for its tranquil golden sand beaches, thrilling water sports, Portuguese heritage forts like Aguada, and buzzing shacks and world-class culinary bistros within short strolling distance.
            </span>
          )}
        </p>
        <button
          onClick={() => setShowFullHighlights(!showFullHighlights)}
          className="inline-flex items-center gap-1 font-semibold text-sm text-[#222222] underline underline-offset-4 cursor-pointer hover:text-black"
        >
          <span>{showFullHighlights ? "Show less" : "Show more"}</span>
          <ChevronRight className="w-4 h-4 mt-0.5" />
        </button>
      </div>
    </div>
  );
};
