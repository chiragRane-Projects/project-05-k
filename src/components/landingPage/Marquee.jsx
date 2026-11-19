"use client";
import React from "react";
import { motion } from "framer-motion";

const keywords = [
  "Bespoke Millwork",
  "Turnkey Execution",
  "Italian Statuario Stone",
  "Acoustic Architecture",
  "Circadian Illumination",
  "Vastu Harmonization",
  "Malad West • Mumbai",
  "Private Penthouses",
  "Artisan Detailing",
];

export default function Marquee() {
  return (
    <div className="bg-[#0e0e11] py-8 overflow-hidden flex whitespace-nowrap border-y border-white/10 select-none">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        className="flex gap-12 items-center text-white"
      >
        {[...keywords, ...keywords, ...keywords].map((item, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="text-xl md:text-2xl font-light tracking-[0.2em] uppercase text-zinc-300">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
