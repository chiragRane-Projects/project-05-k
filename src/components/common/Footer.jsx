"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { studioInfo } from "@/data/studio";

export default function Footer() {
  const replayIntro = () => {
    sessionStorage.removeItem("kimaya_splash_seen");
    window.location.reload();
  };

  return (
    <footer className="bg-[#0a0a0c] text-white pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-48 bg-[#c5a059]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Top Call to Action Banner */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end pb-16 border-b border-white/10 gap-8">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-medium block mb-3">
              (Begin Your Project)
            </span>
            <h3 className="text-3xl md:text-5xl font-light tracking-tight max-w-xl">
              Let&apos;s craft a sanctuary that reflects your life.
            </h3>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={`https://wa.me/${studioInfo.phoneRaw}?text=Hello%20Kimaya%20Interiors!%20I%20would%20like%20to%20discuss%20an%20interior%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#c5a059] text-black hover:bg-[#d8b56f] px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300"
            >
              WhatsApp Studio ↗
            </a>
            <Link
              href="/contact"
              className="border border-white/30 hover:border-white text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300"
            >
              Book Consultation
            </Link>
          </div>
        </div>

        {/* Multi-column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16 border-b border-white/10 text-xs font-light">
          {/* Col 1: Studio Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-[#c5a059]/40">
                <Image
                  src="/logo.jpg"
                  alt="Kimaya Interiors"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-base uppercase tracking-[0.2em] font-medium">
                Kimaya Interiors
              </span>
            </div>
            <p className="text-zinc-400 leading-relaxed max-w-xs text-xs">
              Boutique interior design and turnkey architecture studio based in Malad West, Mumbai. Crafting timeless spaces since 2025.
            </p>
            <button
              onClick={replayIntro}
              className="text-left text-[#c5a059] hover:underline text-[11px] uppercase tracking-wider mt-2"
            >
              ↻ Replay Studio Intro
            </button>
          </div>

          {/* Col 2: Navigation */}
          <div className="flex flex-col gap-3">
            <span className="text-white uppercase tracking-[0.2em] font-medium text-[11px] mb-2">
              Sitemap
            </span>
            <Link href="/projects" className="text-zinc-400 hover:text-white transition-colors">
              Portfolio & Works
            </Link>
            <Link href="/studio" className="text-zinc-400 hover:text-white transition-colors">
              The Studio & Philosophy
            </Link>
            <Link href="/#services" className="text-zinc-400 hover:text-white transition-colors">
              Design Services
            </Link>
            <Link href="/journal" className="text-zinc-400 hover:text-white transition-colors">
              Editorial Journal
            </Link>
            <Link href="/testimonials" className="text-zinc-400 hover:text-white transition-colors">
              Client Stories
            </Link>
            <Link href="/contact" className="text-zinc-400 hover:text-white transition-colors">
              Contact & Studio Visit
            </Link>
          </div>

          {/* Col 3: Studio Location & Hours */}
          <div className="flex flex-col gap-3">
            <span className="text-white uppercase tracking-[0.2em] font-medium text-[11px] mb-2">
              Mumbai Studio
            </span>
            <p className="text-zinc-400 leading-relaxed text-xs">
              {studioInfo.address.full}
            </p>
            <a
              href={studioInfo.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c5a059] hover:underline uppercase tracking-wider text-[11px] inline-flex items-center gap-1 font-medium mt-1"
            >
              Open in Google Maps ↗
            </a>
            <p className="text-zinc-500 text-[11px] mt-2">
              Hours: Mon - Sat 10am - 8pm
            </p>
          </div>

          {/* Col 4: Contact & Social */}
          <div className="flex flex-col gap-3">
            <span className="text-white uppercase tracking-[0.2em] font-medium text-[11px] mb-2">
              Connect
            </span>
            <a
              href={`tel:${studioInfo.phoneRaw}`}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Direct: {studioInfo.phone}
            </a>
            <a
              href={`mailto:${studioInfo.email}`}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              {studioInfo.email}
            </a>
            <a
              href={studioInfo.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c5a059] hover:text-white transition-colors inline-flex items-center gap-1 font-medium mt-1"
            >
              Instagram @the_kimaya_interior_designer ↗
            </a>
            <div className="mt-2 text-zinc-500 text-[10px] uppercase tracking-wider">
              Service Areas: Malad West, Borivali, Kandivali, Goregaon, Andheri, Bandra, Juhu & Greater Mumbai
            </div>
          </div>
        </div>

        {/* Massive Aesthetic Typography Brand Wordmark */}
        <div className="w-full text-center py-10 select-none overflow-hidden">
          <h2 className="text-[18vw] leading-none font-bold tracking-tighter text-zinc-900/90 hover:text-zinc-800/80 transition-colors duration-700">
            KIMAYA
          </h2>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-white/5 text-[11px] text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} Kimaya Interiors. All rights reserved.</p>
          <p className="tracking-widest uppercase text-[10px]">
            Designed with Architectural Precision in Malad, Mumbai
          </p>
        </div>
      </div>
    </footer>
  );
}

