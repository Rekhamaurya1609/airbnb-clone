"use client";

import React, { useState } from "react";
import { Modal } from "@/components/common/Modal";
import { ListingImage } from "@/types/listing";
import { ChevronLeft, ChevronRight, Grid } from "lucide-react";

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: ListingImage[];
  title: string;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({
  isOpen,
  onClose,
  images,
  title,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"grid" | "slideshow">("grid");

  const categories = ["All", ...Array.from(new Set(images.map((img) => img.category)))];

  const filteredImages =
    selectedCategory === "All"
      ? images
      : images.filter((img) => img.category === selectedCategory);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="5xl">
      <div className="space-y-6">
        {/* Category filter pills & View mode toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setActivePhotoIndex(0);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#222222] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode(viewMode === "grid" ? "slideshow" : "grid")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-gray-300 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <Grid className="w-3.5 h-3.5" />
              {viewMode === "grid" ? "Slideshow View" : "Grid View"}
            </button>
          </div>
        </div>

        {viewMode === "grid" ? (
          /* Grid View */
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredImages.map((img, idx) => (
              <div
                key={img.id}
                onClick={() => {
                  setActivePhotoIndex(idx);
                  setViewMode("slideshow");
                }}
                className="group relative rounded-2xl overflow-hidden bg-gray-100 aspect-4/3 cursor-pointer shadow-xs hover:shadow-md transition-shadow"
              >
                <img
                  src={img.url}
                  alt={img.caption}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-xs font-medium">{img.caption}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Slideshow View */
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden bg-black aspect-16/10 flex items-center justify-center">
              <img
                src={filteredImages[activePhotoIndex]?.url}
                alt={filteredImages[activePhotoIndex]?.caption}
                className="max-w-full max-h-full object-contain"
              />

              {filteredImages.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActivePhotoIndex((prev) =>
                        prev === 0 ? filteredImages.length - 1 : prev - 1
                      )
                    }
                    className="absolute left-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-gray-900 shadow-md cursor-pointer transition-transform active:scale-95"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      setActivePhotoIndex((prev) =>
                        prev === filteredImages.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="absolute right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-gray-900 shadow-md cursor-pointer transition-transform active:scale-95"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500 px-1">
              <span>{filteredImages[activePhotoIndex]?.caption}</span>
              <span className="font-medium">
                {activePhotoIndex + 1} / {filteredImages.length}
              </span>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
