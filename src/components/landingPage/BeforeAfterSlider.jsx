"use client";
import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const transformations = [
  {
    id: "penthouse-living",
    title: "Oberoi Sky City Penthouse",
    location: "Malad / Borivali West",
    beforeImg: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
    afterImg: "/livingroom2.jpeg",
    beforeLabel: "Bare Concrete & Exposed Conduit",
    afterLabel: "Acoustic Walnut & Statuario Marble",
    specs: "3,450 sq.ft Duplex • 14 Weeks Turnkey",
  },
  {
    id: "verena-bedroom",
    title: "Verena Master Suite",
    location: "Palm Spring, Malad West",
    beforeImg: "https://images.unsplash.com/photo-1541888946425-d0fbb1861593?auto=format&fit=crop&w=1600&q=80",
    afterImg: "/bedroom1.jpeg",
    beforeLabel: "Raw Masonry & Brick Wall",
    afterLabel: "Fluted Oak & Ambient Cove Glow",
    specs: "2,200 sq.ft Residence • 10 Weeks",
  },
  {
    id: "culinary-dining",
    title: "Sculptural Dining Salon",
    location: "Mindspace Enclave, Malad",
    beforeImg: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80",
    afterImg: "/dining1.jpeg",
    beforeLabel: "Standard Developer Shell",
    afterLabel: "Bespoke Travertine & Brass Gallery",
    specs: "1,450 sq.ft Culinary • 8 Weeks",
  },
];

export default function BeforeAfterSlider() {
  const [activeTab, setActiveTab] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const activeItem = transformations[activeTab];

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  }, []);

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <section className="bg-[#0e0e11] text-white py-24 md:py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-medium block mb-2">
              (The Transformation)
            </span>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight">
              From Bare Shell to{" "}
              <span className="font-serif italic text-zinc-300">
                Bespoke Sanctuary
              </span>
            </h2>
            <p className="text-zinc-400 font-light mt-3 text-sm md:text-base max-w-lg">
              Drag the interactive slider to witness how our turnkey architecture
              and artisan millwork elevates raw concrete into timeless luxury.
            </p>
          </div>

          {/* Room Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {transformations.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(idx);
                  setSliderPos(50);
                }}
                className={`text-xs uppercase tracking-wider px-4 py-2.5 rounded-full transition-all duration-300 ${
                  activeTab === idx
                    ? "bg-[#c5a059] text-black font-semibold shadow-lg"
                    : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Comparison Container */}
        <div
          ref={containerRef}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative w-full aspect-[16/10] md:aspect-[21/10] rounded-2xl overflow-hidden cursor-ew-resize select-none border border-white/10 shadow-2xl bg-zinc-900"
        >
          {/* AFTER IMAGE (Base Layer - 100% width) */}
          <div className="absolute inset-0">
            <Image
              src={activeItem.afterImg}
              alt={activeItem.afterLabel}
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
            {/* After Tag */}
            <div className="absolute bottom-6 right-6 z-10 bg-black/75 backdrop-blur-md border border-[#c5a059]/40 px-4 py-2 rounded-full text-[11px] uppercase tracking-wider text-white font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#c5a059] animate-pulse" />
              <span>{activeItem.afterLabel}</span>
            </div>
          </div>

          {/* BEFORE IMAGE (Clipped Layer - clipped to sliderPos) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <div className="relative w-full h-full min-w-full" style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : "100%" }}>
              <Image
                src={activeItem.beforeImg}
                alt={activeItem.beforeLabel}
                fill
                className="object-cover filter grayscale contrast-110 brightness-90"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            {/* Before Tag */}
            <div className="absolute bottom-6 left-6 z-10 bg-black/80 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-[11px] uppercase tracking-wider text-zinc-300 font-medium">
              <span>{activeItem.beforeLabel}</span>
            </div>
          </div>

          {/* Divider Handle */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-[#c5a059] shadow-[0_0_15px_rgba(197,160,89,0.8)] z-20 pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            {/* Center Drag Handle Badge */}
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#0d0d0f] border-2 border-[#c5a059] flex items-center justify-center text-white shadow-2xl pointer-events-auto cursor-ew-resize">
              <div className="flex items-center gap-1 text-[11px] font-bold text-[#c5a059]">
                <span>◀</span>
                <span>▶</span>
              </div>
            </div>
          </div>
        </div>

        {/* Project Meta Bar Below Slider */}
        <div className="mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-zinc-400 gap-4 pt-4 border-t border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-[#c5a059] font-medium uppercase tracking-wider">
              {activeItem.location}
            </span>
            <span className="text-zinc-600">•</span>
            <span>{activeItem.specs}</span>
          </div>

          <div className="text-[11px] text-zinc-500 font-mono">
            DRAG HANDLE HORIZONTALLY TO COMPARE
          </div>
        </div>
      </div>
    </section>
  );
}

