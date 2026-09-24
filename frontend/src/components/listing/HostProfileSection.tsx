import React from "react";
import { Host } from "@/types/listing";
import { CheckCircle2, Star, ShieldCheck, GraduationCap, PartyPopper } from "lucide-react";

interface HostProfileSectionProps {
  host: Host;
}

export const HostProfileSection: React.FC<HostProfileSectionProps> = ({ host }) => {
  return (
    <div id="host-profile" className="py-12 border-b border-gray-200">
      <h3 className="text-xl sm:text-[22px] font-bold text-[#222222] mb-8">
        Meet your host
      </h3>

      {/* Main 2-Column Section Layout: Left = Host Card & Trivia, Right = Co-Hosts & Details */}
      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-12 lg:gap-16 items-start">
        {/* LEFT SIDE: Compact Host Card (375-380px) + Trivia below */}
        <div className="w-full max-w-[380px] space-y-8">
          {/* Compact Host Card */}
          <div className="w-full bg-white rounded-3xl border border-gray-200 shadow-[0_6px_20px_rgba(0,0,0,0.08)] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-6">
              {/* Left: Avatar with Verified badge + Name + Host label */}
              <div className="flex flex-col items-center text-center flex-1 min-w-0">
                <div className="relative mb-3">
                  <div className="w-[104px] h-[104px] rounded-full overflow-hidden border border-gray-100 bg-gray-100 shadow-2xs">
                    <img
                      src={host.avatar}
                      alt={host.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#FF385C] text-white flex items-center justify-center border-2 border-white shadow-xs">
                    <CheckCircle2 className="w-4 h-4 fill-[#FF385C] text-white" />
                  </div>
                </div>

                <h4 className="text-[20px] font-bold text-[#222222] leading-tight truncate w-full">
                  {host.name}
                </h4>
                <span className="text-sm font-medium text-gray-600 mt-1">
                  Host
                </span>
              </div>

              {/* Right: Statistics arranged vertically */}
              <div className="flex flex-col justify-between py-1 shrink-0 w-[110px]">
                <div className="pb-3 border-b border-gray-200">
                  <div className="text-[18px] font-extrabold text-[#222222] leading-tight">
                    {host.reviewsCount.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-gray-500 font-semibold tracking-wide">
                    Reviews
                  </div>
                </div>

                <div className="py-3 border-b border-gray-200">
                  <div className="text-[18px] font-extrabold text-[#222222] flex items-center gap-1 leading-tight">
                    <span>{host.rating}</span>
                    <Star className="w-3.5 h-3.5 fill-[#222222] text-[#222222]" />
                  </div>
                  <div className="text-[10px] text-gray-500 font-semibold tracking-wide">
                    Rating
                  </div>
                </div>

                <div className="pt-3">
                  <div className="text-[18px] font-extrabold text-[#222222] leading-tight">
                    {host.yearsHosting}
                  </div>
                  <div className="text-[10px] text-gray-500 font-semibold tracking-wide">
                    Years hosting
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Host Trivia Directly Below Card on Left */}
          <div className="space-y-4 text-sm text-[#222222]">
            <div className="flex items-center gap-3.5">
              <PartyPopper className="w-5 h-5 text-gray-700 shrink-0" />
              <span className="text-[15px] text-gray-800">Born in the 80s</span>
            </div>
            <div className="flex items-center gap-3.5">
              <GraduationCap className="w-5 h-5 text-gray-700 shrink-0" />
              <span className="text-[15px] text-gray-800">Where I went to school: NICMAR GOA</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Co-Hosts + Host details + Message host + Payment protection note */}
        <div className="w-full space-y-8">
          {/* Co-Hosts in 3 columns */}
          <div>
            <h4 className="text-[17px] font-bold text-[#222222] mb-4">Co-hosts</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6">
              {host.coHosts.map((co) => (
                <div key={co.name} className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 text-gray-700 flex items-center justify-center font-bold text-sm shrink-0 border border-gray-100">
                    {co.avatar ? (
                      <img src={co.avatar} alt={co.name} className="w-full h-full object-cover" />
                    ) : (
                      <span>{co.name.charAt(0)}</span>
                    )}
                  </div>
                  <span className="text-sm font-medium text-[#222222] truncate">
                    {co.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Host details */}
          <div className="pt-6 border-t border-gray-200 space-y-2">
            <h4 className="text-[17px] font-bold text-[#222222] mb-3">Host details</h4>
            <p className="text-sm text-[#222222]">
              Response rate: <span className="font-semibold text-gray-900">{host.responseRate}</span>
            </p>
            <p className="text-sm text-[#222222]">
              Responds within: <span className="font-semibold text-gray-900">{host.responseTime}</span>
            </p>

            <div className="pt-4">
              <button className="px-6 py-3.5 rounded-xl bg-[#222222] hover:bg-black text-white font-semibold text-sm transition-colors cursor-pointer active:scale-98">
                Message host
              </button>
            </div>
          </div>

          {/* Payment protection text */}
          <div className="pt-6 border-t border-gray-200 flex items-start gap-3 text-xs text-gray-500 leading-normal max-w-xl">
            <ShieldCheck className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
            <span>To help protect your payment, always use Airbnb to send money and communicate with hosts.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
