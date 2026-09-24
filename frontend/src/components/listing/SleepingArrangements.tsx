import React from "react";
import { SleepingSpace } from "@/types/listing";

interface SleepingArrangementsProps {
  spaces: SleepingSpace[];
}

export const SleepingArrangements: React.FC<SleepingArrangementsProps> = ({
  spaces,
}) => {
  return (
    <div className="py-8 border-b border-gray-200">
      <h3 className="text-xl sm:text-[22px] font-bold text-[#222222] mb-6">
        Where you&apos;ll sleep
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {spaces.map((space) => (
          <div
            key={space.id}
            className="p-5 rounded-2xl border border-gray-200 hover:border-gray-300 transition-colors bg-white shadow-xs space-y-3"
          >
            <div className="rounded-xl overflow-hidden aspect-16/10 bg-gray-100">
              <img
                src={space.imageUrl}
                alt={space.title}
                className="w-full h-full object-cover hover:scale-102 transition-transform duration-300"
                loading="lazy"
              />
            </div>
            <div>
              <h4 className="font-semibold text-base text-[#222222]">{space.title}</h4>
              <p className="text-xs text-gray-500 mt-0.5">{space.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
