import React from "react";
import { TopAmenity } from "@/types/listing";
import {
  Utensils,
  Wifi,
  Laptop,
  Car,
  Waves,
  Bath,
  PawPrint,
  Camera,
  ShieldAlert,
  BellOff,
} from "lucide-react";

interface AmenitiesSectionProps {
  topAmenities: TopAmenity[];
  totalCount: number;
  onShowAll: () => void;
}

export const AmenitiesSection: React.FC<AmenitiesSectionProps> = ({
  topAmenities,
  totalCount,
  onShowAll,
}) => {
  const iconMap: Record<string, React.ReactNode> = {
    utensils: <Utensils className="w-6 h-6 text-gray-700 shrink-0" />,
    wifi: <Wifi className="w-6 h-6 text-gray-700 shrink-0" />,
    laptop: <Laptop className="w-6 h-6 text-gray-700 shrink-0" />,
    car: <Car className="w-6 h-6 text-gray-700 shrink-0" />,
    waves: <Waves className="w-6 h-6 text-gray-700 shrink-0" />,
    bath: <Bath className="w-6 h-6 text-gray-700 shrink-0" />,
    "paw-print": <PawPrint className="w-6 h-6 text-gray-700 shrink-0" />,
    camera: <Camera className="w-6 h-6 text-gray-700 shrink-0" />,
    "shield-alert": <ShieldAlert className="w-6 h-6 text-gray-400 shrink-0" />,
    "bell-off": <BellOff className="w-6 h-6 text-gray-400 shrink-0" />,
  };

  return (
    <div id="amenities" className="py-8 border-b border-gray-200">
      <h3 className="text-xl sm:text-[22px] font-bold text-[#222222] mb-6">
        What this place offers
      </h3>

      {/* 2-Column Amenities Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4.5 gap-x-8 sm:gap-x-12 mb-8">
        {topAmenities.map((item) => (
          <div key={item.id} className="flex items-center gap-4 text-[15px] sm:text-[16px] text-[#222222]">
            {iconMap[item.icon] || <Wifi className="w-6 h-6 text-gray-700 shrink-0" />}
            <span className={item.available ? "font-normal" : "text-gray-500 line-through"}>
              {item.name}
            </span>
          </div>
        ))}
      </div>

      {/* Show all button */}
      <button
        onClick={onShowAll}
        className="px-6 py-3 rounded-lg border border-gray-900 hover:bg-gray-50 text-[#222222] font-semibold text-sm transition-colors cursor-pointer"
      >
        Show all {totalCount} amenities
      </button>
    </div>
  );
};
