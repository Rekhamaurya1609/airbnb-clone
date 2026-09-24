"use client";

import React from "react";

interface MobileReservationBarProps {
  priceText: string;
  dateRangeText: string;
  onReserveClick: () => void;
}

export const MobileReservationBar: React.FC<MobileReservationBarProps> = ({
  priceText,
  dateRangeText,
  onReserveClick,
}) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 px-6 py-3.5 flex items-center justify-between shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
      <div>
        <div className="text-base font-bold text-gray-900">{priceText}</div>
        <div className="text-xs text-gray-600 underline font-medium cursor-pointer">
          {dateRangeText}
        </div>
      </div>

      <button
        onClick={onReserveClick}
        className="shrink-0 px-6 py-3 rounded-xl bg-gradient-to-r from-[#E61E4D] via-[#E31C5F] to-[#D70466] hover:opacity-95 text-white font-bold text-sm shadow-md cursor-pointer transition-transform active:scale-95 min-h-[44px]"
      >
        Reserve
      </button>
    </div>
  );
};
