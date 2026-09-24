import React from "react";
import { Host } from "@/types/listing";

interface HostRowProps {
  host: Host;
}

export const HostRow: React.FC<HostRowProps> = ({ host }) => {
  return (
    <div className="flex items-center gap-4 py-5 border-y border-gray-200 my-6">
      <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 shrink-0 border border-gray-200">
        <img
          src={host.avatar}
          alt={host.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div>
        <h3 className="font-semibold text-base text-[#222222]">
          Hosted by {host.name}
        </h3>
        <p className="text-xs text-gray-500 font-medium mt-0.5">
          {host.yearsHosting} years hosting · {host.rating}★ ({host.reviewsCount} reviews)
        </p>
      </div>
    </div>
  );
};
