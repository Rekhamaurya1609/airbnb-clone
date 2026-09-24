import React from "react";
import { ThingsToKnow } from "@/types/listing";
import { ChevronRight, Calendar, Clock, ShieldAlert } from "lucide-react";

interface ThingsToKnowSectionProps {
  thingsToKnow: ThingsToKnow;
}

export const ThingsToKnowSection: React.FC<ThingsToKnowSectionProps> = ({
  thingsToKnow,
}) => {
  return (
    <div className="py-10 border-b border-gray-200">
      <h3 className="text-xl sm:text-[22px] font-bold text-[#222222] mb-6">
        Things to know
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* 1. Cancellation Policy */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-700" />
            <h4 className="font-semibold text-base text-[#222222]">
              {thingsToKnow.cancellationPolicy.title}
            </h4>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            {thingsToKnow.cancellationPolicy.summary}
          </p>
          <p className="text-xs text-gray-500">
            {thingsToKnow.cancellationPolicy.detail}
          </p>
          <button className="inline-flex items-center gap-1 font-semibold text-sm text-[#222222] underline cursor-pointer hover:text-black">
            <span>Learn more</span>
            <ChevronRight className="w-4 h-4 mt-0.5" />
          </button>
        </div>

        {/* 2. House Rules */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-gray-700" />
            <h4 className="font-semibold text-base text-[#222222]">
              {thingsToKnow.houseRules.title}
            </h4>
          </div>
          <ul className="text-sm text-gray-600 space-y-2">
            {thingsToKnow.houseRules.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
          <button className="inline-flex items-center gap-1 font-semibold text-sm text-[#222222] underline cursor-pointer hover:text-black">
            <span>Learn more</span>
            <ChevronRight className="w-4 h-4 mt-0.5" />
          </button>
        </div>

        {/* 3. Safety & Property */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-gray-700" />
            <h4 className="font-semibold text-base text-[#222222]">
              {thingsToKnow.safetyAndProperty.title}
            </h4>
          </div>
          <ul className="text-sm text-gray-600 space-y-2">
            {thingsToKnow.safetyAndProperty.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <button className="inline-flex items-center gap-1 font-semibold text-sm text-[#222222] underline cursor-pointer hover:text-black">
            <span>Learn more</span>
            <ChevronRight className="w-4 h-4 mt-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
