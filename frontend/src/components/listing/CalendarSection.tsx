"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Keyboard } from "lucide-react";

interface CalendarSectionProps {
  checkInDate?: string; // e.g. "10/18/2026"
  checkOutDate?: string; // e.g. "10/23/2026"
  nights: number;
  onDatesChange: (checkIn: string, checkOut: string, nights: number) => void;
  onClearDates: () => void;
}

export const CalendarSection: React.FC<CalendarSectionProps> = ({
  nights,
  onDatesChange,
  onClearDates,
}) => {
  // Current months in view: default starts at October 2026 (month index 9)
  const [currentMonthIndex, setCurrentMonthIndex] = useState(9); // 0-indexed: 9 = Oct
  const [currentYear, setCurrentYear] = useState(2026);

  // Selected days in current state (day numbers in Oct 2026)
  const [startDay, setStartDay] = useState<number>(18);
  const [endDay, setEndDay] = useState<number>(23);
  const [selectingStep, setSelectingStep] = useState<"start" | "end">("start");
  const [showKeyboardModal, setShowKeyboardModal] = useState(false);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Helper to generate calendar matrix for a given month and year
  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay(); // 0 = Sun
  };

  const handlePrevMonth = () => {
    if (currentMonthIndex === 0) {
      setCurrentMonthIndex(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonthIndex((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonthIndex === 11) {
      setCurrentMonthIndex(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonthIndex((m) => m + 1);
    }
  };

  const handleDayClick = (day: number, monthOffset: number) => {
    if (monthOffset !== 0) return; // For simplicity, handle current primary month

    if (selectingStep === "start" || day < startDay) {
      setStartDay(day);
      setEndDay(day + 5 > 31 ? 31 : day + 5);
      setSelectingStep("end");
      const computedNights = (day + 5 > 31 ? 31 : day + 5) - day;
      onDatesChange(
        `10/${day < 10 ? "0" + day : day}/2026`,
        `10/${(day + 5) < 10 ? "0" + (day + 5) : (day + 5)}/2026`,
        computedNights
      );
    } else {
      setEndDay(day);
      setSelectingStep("start");
      const computedNights = day - startDay;
      onDatesChange(
        `10/${startDay < 10 ? "0" + startDay : startDay}/2026`,
        `10/${day < 10 ? "0" + day : day}/2026`,
        computedNights
      );
    }
  };

  const handleClear = () => {
    setStartDay(18);
    setEndDay(23);
    setSelectingStep("start");
    onClearDates();
  };

  // Render a single month calendar grid
  const renderMonthGrid = (monthIndex: number, year: number, isSecondary = false) => {
    const totalDays = getDaysInMonth(monthIndex, year);
    const firstDay = getFirstDayOfMonth(monthIndex, year);
    const blanks = Array.from({ length: firstDay });
    const days = Array.from({ length: totalDays }, (_, i) => i + 1);

    return (
      <div className="w-full">
        {/* Month Header */}
        <div className="flex items-center justify-between font-bold text-sm text-[#222222] mb-4 h-8 px-2">
          {!isSecondary && (
            <button
              onClick={handlePrevMonth}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 cursor-pointer"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
          {isSecondary && <div className="w-8" />}

          <span className="text-center font-bold">
            {monthNames[monthIndex]} {year}
          </span>

          {isSecondary ? (
            <button
              onClick={handleNextMonth}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 cursor-pointer"
              aria-label="Next month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="w-8" />
          )}
        </div>

        {/* Days of week */}
        <div className="grid grid-cols-7 text-center text-xs font-semibold text-gray-500 mb-2">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <div key={i} className="py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-y-1 text-center text-xs font-semibold">
          {blanks.map((_, i) => (
            <div key={`blank-${i}`} className="h-10" />
          ))}

          {days.map((day) => {
            const isOct = monthIndex === 9;
            const isSelectedStart = isOct && day === startDay;
            const isSelectedEnd = isOct && day === endDay;
            const isInRange = isOct && day > startDay && day < endDay;
            const isPast = isOct && day < 18;

            let dayClasses = "h-10 w-10 mx-auto flex items-center justify-center rounded-full transition-colors cursor-pointer ";

            if (isSelectedStart || isSelectedEnd) {
              dayClasses += "bg-[#222222] text-white font-bold shadow-xs";
            } else if (isInRange) {
              dayClasses += "bg-gray-100 text-[#222222] rounded-none";
            } else if (isPast) {
              dayClasses += "text-gray-300 line-through cursor-not-allowed";
            } else {
              dayClasses += "text-[#222222] hover:border hover:border-black";
            }

            return (
              <div
                key={day}
                className={`h-10 flex items-center justify-center ${
                  isInRange ? "bg-gray-100" : ""
                } ${isSelectedStart ? "rounded-l-full" : ""} ${
                  isSelectedEnd ? "rounded-r-full" : ""
                }`}
              >
                <button
                  onClick={() => !isPast && handleDayClick(day, isSecondary ? 1 : 0)}
                  disabled={isPast}
                  className={dayClasses}
                >
                  {day}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const nextMonthIndex = (currentMonthIndex + 1) % 12;
  const nextYear = currentMonthIndex === 11 ? currentYear + 1 : currentYear;

  return (
    <div className="py-8 border-b border-gray-200">
      {/* Title & Subtitle */}
      <h3 className="text-xl sm:text-[22px] font-bold text-[#222222]">
        {nights} nights in Candolim
      </h3>
      <p className="text-xs text-gray-500 mt-1 mb-6">
        {startDay} Oct 2026 – {endDay} Oct 2026
      </p>

      {/* Dual Month Calendar Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl">
        {renderMonthGrid(currentMonthIndex, currentYear, false)}
        <div className="hidden md:block">
          {renderMonthGrid(nextMonthIndex, nextYear, true)}
        </div>
      </div>

      {/* Bottom Controls: Keyboard helper & Clear dates */}
      <div className="flex items-center justify-between mt-6 text-xs font-semibold text-[#222222] pt-2 relative">
        <button
          onClick={() => setShowKeyboardModal(!showKeyboardModal)}
          className="inline-flex items-center gap-1.5 hover:underline cursor-pointer text-gray-700"
          aria-label="Keyboard shortcuts"
        >
          <Keyboard className="w-4 h-4" />
        </button>

        {showKeyboardModal && (
          <>
            <div
              className="fixed inset-0 z-30"
              onClick={() => setShowKeyboardModal(false)}
            />
            <div className="absolute bottom-8 left-0 w-72 bg-white border border-gray-200 rounded-2xl shadow-xl p-4 z-40 text-xs space-y-2.5 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between font-bold text-sm text-gray-900 pb-1 border-b border-gray-100">
                <span>Keyboard shortcuts</span>
                <button
                  onClick={() => setShowKeyboardModal(false)}
                  className="text-gray-400 hover:text-black cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <div className="space-y-1.5 text-gray-600">
                <div className="flex justify-between"><span className="bg-gray-100 px-1.5 py-0.5 rounded text-[10px] font-medium">← / →</span><span>Move by 1 day</span></div>
                <div className="flex justify-between"><span className="bg-gray-100 px-1.5 py-0.5 rounded text-[10px] font-medium">↑ / ↓</span><span>Move by 1 week</span></div>
                <div className="flex justify-between"><span className="bg-gray-100 px-1.5 py-0.5 rounded text-[10px] font-medium">PgUp / PgDn</span><span>Switch month</span></div>
                <div className="flex justify-between"><span className="bg-gray-100 px-1.5 py-0.5 rounded text-[10px] font-medium">Enter / Space</span><span>Select date</span></div>
              </div>
            </div>
          </>
        )}

        <button
          onClick={handleClear}
          className="underline hover:text-black cursor-pointer underline-offset-2"
        >
          Clear dates
        </button>
      </div>
    </div>
  );
};
