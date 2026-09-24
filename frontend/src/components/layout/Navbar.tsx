"use client";

import React, { useState } from "react";
import { Search, Globe, Menu, User, ChevronLeft } from "lucide-react";

interface NavbarProps {
  onShare?: () => void;
  isSaved?: boolean;
  onToggleSave?: () => void;
  isVisible?: boolean;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className="relative w-full h-[85px] bg-white border-b border-[#EBEBEB] select-none">
      {/* Desktop Navbar (>= 768px) - Centered Container with 3-Part Layout */}
      <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] items-center max-w-7xl mx-auto px-4 sm:px-10 md:px-14 h-full w-full">
        {/* LEFT: Airbnb Logo Asset */}
        <div className="flex items-center justify-start">
          <img
            src="/Airbnb_Logo_2.webp"
            alt="Airbnb"
            className="w-[118px] h-auto max-h-[36px] object-contain cursor-pointer select-none -translate-x-[96px]"
          />
        </div>

        {/* CENTER: Centered Airbnb-Style Search Pill (440px x 50px) */}
        <div className="flex items-center justify-center">
          <div className="flex items-center w-[440px] h-[50px] border border-[#DDDDDD] rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_2px_4px_rgba(0,0,0,0.18)] transition-shadow cursor-pointer select-none">
            <button className="flex-1 text-center text-[14px] font-semibold text-[#222222] truncate px-3 py-1 cursor-pointer hover:opacity-80 transition-opacity">
              Anywhere
            </button>
            <div className="h-6 w-[1px] bg-[#DDDDDD] shrink-0" />
            <button className="flex-1 text-center text-[14px] font-semibold text-[#222222] truncate px-3 py-1 cursor-pointer hover:opacity-80 transition-opacity">
              Anytime
            </button>
            <div className="h-6 w-[1px] bg-[#DDDDDD] shrink-0" />
            <div className="flex-[1.2] flex items-center justify-between pl-3 pr-1.5 min-w-0">
              <span className="text-[14px] font-normal text-[#717171] truncate">
                Add guests
              </span>
              <div className="w-10 h-10 rounded-full bg-[#FF385C] flex items-center justify-center text-white shrink-0 hover:bg-[#E00B41] transition-colors shadow-xs ml-2 cursor-pointer">
                <Search className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Become a host + Globe + Menu/User (approx 16px spacing between controls) */}
        <div className="flex items-center justify-end gap-4 text-sm font-semibold">
          <button className="px-3 py-2 rounded-full hover:bg-gray-100 transition-colors text-[#222222] font-medium text-[14px] cursor-pointer">
            Become a host
          </button>
          <button
            className="w-10 h-10 rounded-full hover:bg-gray-100 transition-colors flex items-center justify-center text-[#222222] cursor-pointer"
            aria-label="Language and currency"
          >
            <Globe className="w-4 h-4" />
          </button>

          {/* User Profile Pill Dropdown (approx 60-64px wide x 46-48px high) */}
          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center justify-between w-[64px] h-[46px] border border-[#DDDDDD] rounded-full px-2.5 hover:shadow-md transition-shadow cursor-pointer bg-white"
              aria-label="Main navigation menu"
            >
              <Menu className="w-4 h-4 text-[#222222] stroke-[2.5]" />
              <div className="w-7 h-7 rounded-full bg-[#717171] text-white flex items-center justify-center overflow-hidden">
                <User className="w-3.5 h-3.5 fill-white" />
              </div>
            </button>

            {userMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setUserMenuOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 text-sm animate-in fade-in zoom-in-95 duration-150">
                  <div className="py-1">
                    <button
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full text-left px-4 py-2.5 hover:bg-gray-50 font-semibold text-gray-900"
                    >
                      Sign up
                    </button>
                    <button
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full text-left px-4 py-2.5 hover:bg-gray-50 text-gray-700"
                    >
                      Log in
                    </button>
                  </div>
                  <div className="border-t border-gray-100 my-1" />
                  <div className="py-1">
                    <button
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full text-left px-4 py-2.5 hover:bg-gray-50 text-gray-700"
                    >
                      Airbnb your home
                    </button>
                    <button
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full text-left px-4 py-2.5 hover:bg-gray-50 text-gray-700"
                    >
                      Help Centre
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navbar (< 768px) - Clean Search Capsule with Back Arrow */}
      <div className="flex md:hidden items-center gap-3 px-4 h-16 w-full bg-white">
        <button
          onClick={() => window.history.back()}
          className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors cursor-pointer shrink-0"
          aria-label="Go back"
        >
          <ChevronLeft className="w-5 h-5 text-gray-800" />
        </button>

        <div className="flex-1 flex items-center gap-3 h-11 px-4 border border-gray-200 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.06)] bg-white cursor-pointer hover:shadow-md transition-shadow">
          <Search className="w-4 h-4 text-gray-700 stroke-[2.5] shrink-0" />
          <div className="flex flex-col justify-center min-w-0">
            <span className="text-xs font-semibold text-gray-900 truncate">
              Anywhere · Anytime
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
