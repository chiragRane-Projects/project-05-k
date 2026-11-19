"use client";
import React from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import Image from "next/image";
import Link from "next/link";
import { studioInfo } from "@/data/studio";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 bg-white text-zinc-950">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: 60% Visual Weight */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div className="relative h-[380px] sm:h-[500px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/entrancedoor1.jpeg"
              alt="Artisan crafted fluted teak entryway by Kimaya Interiors"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 35vw"
            />
            <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-wider text-white">
              Bespoke Teak Millwork
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="relative h-[230px] sm:h-[290px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/bathroom2.jpeg"
                alt="Micro-cement powder room with backlit mirror"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 30vw"
              />
              <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-wider text-white">
                Seamless Stone
              </div>
            </div>

            <div className="bg-[#f7f6f2] p-6 rounded-2xl border border-zinc-200 flex flex-col justify-center">
              <span className="text-xs uppercase tracking-widest text-[#9e7d38] font-semibold">
                Studio Location
              </span>
              <p className="text-sm font-light text-zinc-800 mt-1">
                Marve Road, Malad West, Mumbai
              </p>
              <Link
                href="/studio"
                className="mt-3 text-xs uppercase tracking-widest font-semibold underline underline-offset-4 hover:text-[#9e7d38]"
              >
                Read Studio Story →
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Right Column: 40% Editorial Content */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="text-xs uppercase tracking-[0.3em] text-[#9e7d38] font-semibold">
            (The Studio)
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.1]">
            Designing Interiors with{" "}
            <span className="font-serif italic text-zinc-600">
              Purpose &amp; Precision
            </span>
          </h2>
          <p className="text-zinc-600 font-light leading-relaxed text-base">
            Founded in Malad, Kimaya Interiors was born from a singular belief:
            that true luxury is not excess, but deep intentionality. We approach
            every apartment and penthouse as an acoustic and sensory refuge from
            Mumbai&apos;s frantic pulse.
          </p>
          <p className="text-zinc-600 font-light leading-relaxed text-sm">
            Through honest materials—Italian travertine, smoked European oak,
            brushed brass, and breathable mineral plasters—we curate spaces that
            age with poise and elevate everyday rituals.
          </p>

          {/* Metric Stats */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-zinc-200">
            <div>
              <p className="text-3xl md:text-4xl font-light tracking-tighter text-zinc-900">
                <CountUp end={15} duration={2.5} enableScrollSpy scrollSpyOnce />+
              </p>
              <p className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">
                Handed Over
              </p>
            </div>

            <div>
              <p className="text-3xl md:text-4xl font-light tracking-tighter text-zinc-900">
                100%
              </p>
              <p className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">
                On-Time Handover
              </p>
            </div>

            <div>
              <p className="text-3xl md:text-4xl font-light tracking-tighter text-zinc-900">
                <CountUp end={4.9} decimals={1} duration={2.5} enableScrollSpy scrollSpyOnce />★
              </p>
              <p className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">
                Client Rating
              </p>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/studio"
              className="inline-flex items-center gap-2 bg-black text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#9e7d38] transition-colors shadow-lg"
            >
              <span>Explore The Studio</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
