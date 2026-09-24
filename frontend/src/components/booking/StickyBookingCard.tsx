"use client";

import React, { useState } from "react";
import { PriceCalculation } from "@/types/listing";
import { ChevronDown, ChevronUp, Flag, Plus, Minus } from "lucide-react";

interface StickyBookingCardProps {
  priceText: string;
  checkInDate: string;
  checkOutDate: string;
  freeCancellationDate: string;
  calculation: PriceCalculation | null;
  guestsCount: number;
  onGuestsChange: (count: number) => void;
  onReserveClick: () => void;
  isPromoClaimed: boolean;
  onTogglePromo: () => void;
}

export const StickyBookingCard: React.FC<StickyBookingCardProps> = ({
  priceText,
  checkInDate,
  checkOutDate,
  freeCancellationDate,
  calculation,
  guestsCount,
  onGuestsChange,
  onReserveClick,
  isPromoClaimed,
  onTogglePromo,
}) => {
  const [guestPickerOpen, setGuestPickerOpen] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [infants, setInfants] = useState(0);
  const [pets, setPets] = useState(0);

  const maxGuests = 3;
  const currentTotalGuests = adults + childrenCount;

  const updateGuests = (newAdults: number, newChildren: number) => {
    setAdults(newAdults);
    setChildrenCount(newChildren);
    onGuestsChange(newAdults + newChildren);
  };

  const [pricePart, ...nightsParts] = priceText.split(" for ");
  const nightsPart = nightsParts.length > 0 ? nightsParts.join(" for ") : "";

  return (
    <div className="w-full">
      <div className="rounded-2xl border border-gray-200 p-6 bg-white shadow-[0_6px_16px_rgba(0,0,0,0.12)] space-y-5">
        {/* Price Header */}
        <div className="flex items-baseline justify-between">
          <div className="text-[22px] font-extrabold text-[#222222] tracking-tight">
            {pricePart}
            {nightsPart && (
              <span className="text-base font-normal text-gray-700 ml-1.5">
                for {nightsPart}
              </span>
            )}
          </div>
        </div>

        {/* Segmented Check-in / Check-out / Guest Input Box */}
        <div className="border border-gray-400 rounded-xl overflow-hidden focus-within:border-black transition-colors relative">
          <div className="grid grid-cols-2 divide-x divide-gray-400 border-b border-gray-400">
            {/* Check-In */}
            <div className="p-3">
              <label className="block text-[10px] font-bold text-gray-800 uppercase tracking-wider">
                CHECK-IN
              </label>
              <div className="text-xs font-semibold text-gray-900 mt-0.5">
                {checkInDate}
              </div>
            </div>

            {/* Checkout */}
            <div className="p-3">
              <label className="block text-[10px] font-bold text-gray-800 uppercase tracking-wider">
                CHECKOUT
              </label>
              <div className="text-xs font-semibold text-gray-900 mt-0.5">
                {checkOutDate}
              </div>
            </div>
          </div>

          {/* Guests Selector */}
          <div
            onClick={() => setGuestPickerOpen(!guestPickerOpen)}
            className="p-3 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
          >
            <div>
              <label className="block text-[10px] font-bold text-gray-800 uppercase tracking-wider">
                GUESTS
              </label>
              <div className="text-xs font-semibold text-gray-900 mt-0.5">
                {guestsCount} guest{guestsCount > 1 ? "s" : ""}
                {infants > 0 && `, ${infants} infant${infants > 1 ? "s" : ""}`}
                {pets > 0 && `, ${pets} pet${pets > 1 ? "s" : ""}`}
              </div>
            </div>
            {guestPickerOpen ? (
              <ChevronUp className="w-4 h-4 text-gray-700" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-700" />
            )}
          </div>

          {/* Guest Picker Popover */}
          {guestPickerOpen && (
            <>
              <div
                className="fixed inset-0 z-20"
                onClick={() => setGuestPickerOpen(false)}
              />
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl p-4 z-30 space-y-4 text-xs">
                {/* Adults */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-gray-900">Adults</div>
                    <div className="text-gray-500">Age 13+</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      disabled={adults <= 1}
                      onClick={() => updateGuests(adults - 1, childrenCount)}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:border-black"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold w-4 text-center">{adults}</span>
                    <button
                      disabled={currentTotalGuests >= maxGuests}
                      onClick={() => updateGuests(adults + 1, childrenCount)}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:border-black"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Children */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-gray-900">Children</div>
                    <div className="text-gray-500">Ages 2–12</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      disabled={childrenCount <= 0}
                      onClick={() => updateGuests(adults, childrenCount - 1)}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:border-black"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold w-4 text-center">{childrenCount}</span>
                    <button
                      disabled={currentTotalGuests >= maxGuests}
                      onClick={() => updateGuests(adults, childrenCount + 1)}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:border-black"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Infants */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-gray-900">Infants</div>
                    <div className="text-gray-500">Under 2</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      disabled={infants <= 0}
                      onClick={() => setInfants(infants - 1)}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:border-black"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold w-4 text-center">{infants}</span>
                    <button
                      disabled={infants >= 2}
                      onClick={() => setInfants(infants + 1)}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:border-black"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Pets */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-gray-900">Pets</div>
                    <div className="text-gray-500">Bringing an animal?</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      disabled={pets <= 0}
                      onClick={() => setPets(pets - 1)}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:border-black"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold w-4 text-center">{pets}</span>
                    <button
                      disabled={pets >= 2}
                      onClick={() => setPets(pets + 1)}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:border-black"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">This home allows 3 guests max</span>
                  <button
                    onClick={() => setGuestPickerOpen(false)}
                    className="font-bold underline text-gray-900 hover:text-black cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Free Cancellation Banner */}
        <div className="bg-[#F7F7F7] border border-gray-100 rounded-xl py-3 px-4 text-xs text-center text-gray-700">
          Free cancellation before <span className="font-semibold text-gray-900">{freeCancellationDate}</span>
        </div>

        {/* Primary CTA: Reserve Button */}
        <button
          onClick={onReserveClick}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#E61E4D] via-[#E31C5F] to-[#D70466] hover:opacity-95 text-white font-bold text-base shadow-sm cursor-pointer transition-transform active:scale-[0.98]"
        >
          Reserve
        </button>

        {/* Subtext */}
        <p className="text-xs text-gray-500 text-center">
          You won&apos;t be charged yet
        </p>

        {/* Dynamic Price Breakdown (Collapsible to preserve compact reference view) */}
        {calculation && (
          <div className="pt-2 border-t border-gray-100 text-center">
            <button
              onClick={() => setShowBreakdown(!showBreakdown)}
              className="text-xs font-semibold text-gray-600 underline hover:text-black cursor-pointer inline-flex items-center gap-1"
            >
              <span>{showBreakdown ? "Hide price details" : "Show price details"}</span>
            </button>

            {showBreakdown && (
              <div className="space-y-2.5 pt-3 text-left text-sm animate-in fade-in duration-200">
                <div className="flex justify-between text-gray-600">
                  <span>
                    {calculation.currency}{calculation.basePricePerNight.toLocaleString()} x {calculation.nights} nights
                  </span>
                  <span>
                    {calculation.currency}{calculation.subtotal.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Cleaning fee</span>
                  <span>
                    {calculation.currency}{calculation.cleaningFee.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Airbnb service fee</span>
                  <span>
                    {calculation.currency}{calculation.serviceFee.toLocaleString()}
                  </span>
                </div>

                {calculation.discountClaimed && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>10% Promo Discount</span>
                    <span>
                      -{calculation.currency}{calculation.discountAmount.toLocaleString()}
                    </span>
                  </div>
                )}

                <div className="flex justify-between pt-3 border-t border-gray-200 font-bold text-base text-gray-900">
                  <span>Total before taxes</span>
                  <span>
                    {calculation.currency}{calculation.total.toLocaleString()}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Report listing flag */}
      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500 font-medium">
        <Flag className="w-3.5 h-3.5 fill-gray-500 text-gray-500" />
        <button className="underline hover:text-black cursor-pointer">
          Report this listing
        </button>
      </div>
    </div>
  );
};
