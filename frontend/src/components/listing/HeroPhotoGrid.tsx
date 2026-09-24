"use client";

import React, { useState } from "react";
import { ListingImage } from "@/types/listing";
import { Grid, ChevronLeft, ChevronRight } from "lucide-react";

interface HeroPhotoGridProps {
  images: ListingImage[];
  title: string;
  onShowAllPhotos: () => void;
}

export const HeroPhotoGrid: React.FC<HeroPhotoGridProps> = ({
  images,
  title,
  onShowAllPhotos,
}) => {
  const [mobileIndex, setMobileIndex] = useState(0);

  const mainImage = images[0];
  const sideImages = images.slice(1, 5);

  return (
    <section id="photos" className="relative my-4">
      {/* Desktop & Tablet 5-Image Mosaic Grid */}
      <div className="hidden md:grid grid-cols-4 gap-2 h-[440px] lg:h-[480px] rounded-2xl overflow-hidden group/container">
        {/* Left: 50% Hero Image */}
        <div
          onClick={onShowAllPhotos}
          className="col-span-2 h-full relative cursor-pointer overflow-hidden bg-gray-200"
        >
          {mainImage && (
            <img
              src={mainImage.url}
              alt={mainImage.caption || title}
              className="w-full h-full object-cover hover:scale-102 hover:brightness-95 transition-all duration-300"
            />
          )}
        </div>

        {/* Right: 2x2 Subgrid (4 images) */}
        <div className="col-span-2 grid grid-cols-2 gap-2 h-full">
          {sideImages.map((img, idx) => (
            <div
              key={img.id || idx}
              onClick={onShowAllPhotos}
              className="relative h-full cursor-pointer overflow-hidden bg-gray-200"
            >
              <img
                src={img.url}
                alt={img.caption}
                className="w-full h-full object-cover hover:scale-102 hover:brightness-95 transition-all duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Floating "Show all photos" Button */}
        <button
          onClick={onShowAllPhotos}
          className="absolute bottom-5 right-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-white/95 hover:bg-white text-gray-900 font-semibold text-xs border border-gray-900 shadow-md cursor-pointer transition-transform active:scale-95"
        >
          <Grid className="w-3.5 h-3.5" />
          <span>Show all photos</span>
        </button>
      </div>

      {/* Mobile Single Photo Carousel (< 768px) */}
      <div className="md:hidden relative aspect-4/3 rounded-2xl overflow-hidden bg-gray-100">
        <img
          src={images[mobileIndex]?.url}
          alt={images[mobileIndex]?.caption || title}
          className="w-full h-full object-cover"
        />

        {/* Mobile Next/Prev Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={() =>
                setMobileIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-gray-900 shadow-xs"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() =>
                setMobileIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-gray-900 shadow-xs"
              aria-label="Next photo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Mobile Photo Counter Pill */}
        <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2.5 py-1 rounded-full text-[11px] font-medium">
          {mobileIndex + 1} / {images.length}
        </div>
      </div>
    </section>
  );
};
