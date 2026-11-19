"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { studioInfo } from "@/data/studio";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0d0d0f] text-white pt-32 pb-12 px-6 md:px-12">
      {/* Background Image with Cinematic Grading */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/livingroom2.jpeg"
          alt="Luxury Interior Architecture in Malad West Mumbai by Kimaya Interiors"
          fill
          className="object-cover object-center brightness-[0.42] scale-105 transition-transform duration-1000 ease-out"
          priority
        />
        {/* Editorial Vignette and Dark Wash */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0f] via-transparent to-black/60" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#0d0d0f]/30 to-[#0d0d0f]/80" />
      </div>

      {/* Top Floating Badge */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.25em] text-zinc-300"
        >
          <span className="w-2 h-2 rounded-full bg-[#c5a059] animate-pulse" />
          <span>Bespoke Interior Studio • Malad West, Mumbai</span>
        </motion.div>
      </div>

      {/* Hero Central Editorial Typography (Luneo + Decore style) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto py-12">
        <div className="max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[5.5rem] font-light tracking-tight leading-[0.95]"
          >
            Timeless Interiors.
            <br />
            <span className="font-serif italic font-normal text-gradient text-gold-gradient">
              Crafted for You.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-zinc-300 font-light max-w-xl mt-8 text-base md:text-lg leading-relaxed"
          >
            We curate architectural sanctuaries across Mumbai that balance
            minimalist restraint, tactile materiality, and the unique cadence of
            how you live.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 mt-10"
          >
            <Link
              href="/projects"
              className="bg-[#c5a059] hover:bg-[#d4b068] text-black px-8 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-semibold transition-all duration-300 shadow-xl flex items-center gap-2"
            >
              <span>Explore Portfolio</span>
              <span>→</span>
            </Link>

            <Link
              href="/contact"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300"
            >
              Book Studio Consultation
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom Architectural Metadata Bar */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs text-zinc-400">
        <div className="flex flex-wrap items-center gap-8">
          <div>
            <span className="text-white font-medium block">15+ Residences</span>
            <span className="text-[11px] text-zinc-500">Handed Over in Mumbai</span>
          </div>
          <div className="hidden sm:block w-[1px] h-8 bg-white/10" />
          <div>
            <span className="text-white font-medium block">Turnkey Execution</span>
            <span className="text-[11px] text-zinc-500">Zero Unapproved Cost Escalations</span>
          </div>
          <div className="hidden sm:block w-[1px] h-8 bg-white/10" />
          <div>
            <span className="text-white font-medium block">Malad West Studio</span>
            <span className="text-[11px] text-zinc-500">Direct Material Library & Quarry Sourcing</span>
          </div>
        </div>

        {/* Scroll Prompt */}
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-zinc-400 font-light">
          <span>Scroll to Discover</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-4 h-6 border border-zinc-400 rounded-full flex justify-center pt-1"
          >
            <div className="w-1 h-1.5 bg-[#c5a059] rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
