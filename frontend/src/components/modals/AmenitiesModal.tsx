"use client";

import React, { useState } from "react";
import { Modal } from "@/components/common/Modal";
import { AmenityCategory } from "@/types/listing";
import { Search, Check } from "lucide-react";

interface AmenitiesModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: AmenityCategory[];
  totalCount: number;
}

export const AmenitiesModal: React.FC<AmenitiesModalProps> = ({
  isOpen,
  onClose,
  categories,
  totalCount,
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = categories
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`What this place offers (${totalCount} amenities)`}
      maxWidth="3xl"
    >
      <div className="space-y-6">
        {/* Search bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search amenities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-300 focus:outline-none focus:border-black text-sm transition-colors"
          />
        </div>

        {/* Grouped Amenities */}
        <div className="space-y-8 divide-y divide-gray-100">
          {filteredCategories.map((cat, idx) => (
            <div key={cat.categoryName} className={idx > 0 ? "pt-6" : ""}>
              <h3 className="text-base font-bold text-gray-900 mb-4">
                {cat.categoryName}
              </h3>
              <div className="space-y-3.5">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-start justify-between py-2 border-b border-gray-50 text-sm"
                  >
                    <span
                      className={
                        item.available
                          ? "text-gray-900 font-medium"
                          : "text-gray-500 line-through"
                      }
                    >
                      {item.name}
                    </span>
                    <span className="shrink-0 ml-4">
                      {item.available ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <span className="text-[11px] text-gray-400">
                          {item.note || "Not reported"}
                        </span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <div className="text-center py-12 text-gray-500 text-sm">
              No amenities found matching &quot;{searchTerm}&quot;
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
