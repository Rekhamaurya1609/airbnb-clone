"use client";

import React, { useState } from "react";
import { Modal } from "@/components/common/Modal";
import { PriceCalculation } from "@/types/listing";
import { CheckCircle, Calendar, Users, ShieldCheck } from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  checkInDate: string;
  checkOutDate: string;
  guestsCount: number;
  calculation: PriceCalculation | null;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  title,
  checkInDate,
  checkOutDate,
  guestsCount,
  calculation,
}) => {
  const [isBooked, setIsBooked] = useState(false);
  const [bookingRef, setBookingRef] = useState("AIRBNB-GOA7892");

  const handleConfirm = () => {
    setBookingRef(`AIRBNB-GOA${Math.floor(1000 + Math.random() * 9000)}`);
    setIsBooked(true);
  };

  const handleClose = () => {
    setIsBooked(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isBooked ? "Reservation Confirmed!" : "Request to Book"}
      maxWidth="md"
    >
      {isBooked ? (
        <div className="text-center py-6 space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">You are all set for Goa!</h3>
          <p className="text-sm text-gray-600 max-w-xs mx-auto">
            Your stay at <strong>{title}</strong> is reserved for {checkInDate} – {checkOutDate}.
          </p>
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 text-xs text-gray-500 font-medium">
            Booking Ref: {bookingRef}
          </div>
          <button
            onClick={handleClose}
            className="w-full py-3 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-black transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Property snippet */}
          <div className="pb-4 border-b border-gray-100">
            <h3 className="font-bold text-base text-gray-900">{title}</h3>
            <p className="text-xs text-gray-500 mt-0.5">Candolim, Goa, India</p>
          </div>

          {/* Trip Details */}
          <div className="space-y-3 pb-4 border-b border-gray-100 text-sm">
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Trip Details
            </h4>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-700">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span>Dates</span>
              </div>
              <span className="font-medium text-gray-900">
                {checkInDate} – {checkOutDate} ({calculation?.nights || 5} nights)
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-700">
                <Users className="w-4 h-4 text-gray-400" />
                <span>Guests</span>
              </div>
              <span className="font-medium text-gray-900">{guestsCount} guests</span>
            </div>
          </div>

          {/* Price Breakdown */}
          {calculation && (
            <div className="space-y-2.5 pb-4 border-b border-gray-100 text-sm">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Price Details
              </h4>
              <div className="flex justify-between text-gray-600">
                <span>
                  {calculation.currency}
                  {calculation.basePricePerNight.toLocaleString()} x {calculation.nights} nights
                </span>
                <span>
                  {calculation.currency}
                  {calculation.subtotal.toLocaleString()}
                </span>
              </div>

              {calculation.discountClaimed && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>10% Promo Discount</span>
                  <span>
                    -{calculation.currency}
                    {calculation.discountAmount.toLocaleString()}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-gray-600">
                <span>Cleaning fee</span>
                <span>
                  {calculation.currency}
                  {calculation.cleaningFee.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Airbnb service fee</span>
                <span>
                  {calculation.currency}
                  {calculation.serviceFee.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between pt-3 border-t border-gray-100 font-bold text-base text-gray-900">
                <span>Total ({calculation.currency})</span>
                <span>
                  {calculation.currency}
                  {calculation.total.toLocaleString()}
                </span>
              </div>
            </div>
          )}

          {/* Cancellation Notice */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-gray-50 text-xs text-gray-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>Free cancellation before check-in. You will not be charged until confirmed.</span>
          </div>

          {/* Confirm Button */}
          <button
            onClick={handleConfirm}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#E61E4D] via-[#E31C5F] to-[#D70466] hover:opacity-95 text-white font-bold text-base shadow-md cursor-pointer transition-transform active:scale-98"
          >
            Confirm & Reserve
          </button>
        </div>
      )}
    </Modal>
  );
};
