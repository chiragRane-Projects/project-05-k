import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { studioInfo, processSteps, studioPillars } from "@/data/studio";

export const metadata = {
  title: "The Studio & Design Philosophy",
  description:
    "Explore Kimaya Interiors, a boutique interior architecture and turnkey studio in Malad West, Mumbai. Our 5-step process, craftsmanship values, and material library.",
};

export default function StudioPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#f7f6f2] text-zinc-950 min-h-screen pt-36">
        {/* Studio Hero */}
        <section className="px-6 md:px-12 max-w-7xl mx-auto pb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-[#9e7d38] font-semibold block mb-3">
            (The Studio • Malad West, Mumbai)
          </span>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-light tracking-tight text-zinc-900 leading-[0.95] max-w-4xl">
            Where Architecture{" "}
            <span className="font-serif italic text-zinc-600">
              Meets Restraint.
            </span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 pt-12 border-t border-zinc-200">
            <div className="lg:col-span-5">
              <p className="text-xl md:text-2xl font-light text-zinc-800 leading-relaxed">
                We believe that the homes we inhabit shape the inner lives we lead.
                In a city that never stops moving, our work is the art of quietude.
              </p>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-6 text-zinc-600 font-light text-base leading-relaxed">
              <p>
                Founded in 2025 by Principal Designer {studioInfo.founder}, Kimaya Interiors was established in Malad West to bridge the gap between high-concept European minimalism and the functional realities of Mumbai high-rise living.
              </p>
              <p>
                Too often, luxury in India is synonymous with excessive gilt, reflective surfaces, and chaotic ornamentation. We advocate for the opposite: calm horizontal planes, honest materials that breathe, and meticulous lighting that flatters both space and inhabitant.
              </p>
            </div>
          </div>
        </section>

        {/* 60% Visual Hero Collage */}
        <section className="px-6 md:px-12 max-w-7xl mx-auto pb-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 relative h-[450px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/livingroom2.jpeg"
                alt="Penthouse living pavilion designed by Kimaya Interiors"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60vw"
                priority
              />
              <div className="absolute bottom-6 left-6 bg-black/75 backdrop-blur-md px-4 py-2 rounded-full text-xs text-white">
                Completed Duplex Penthouse • Borivali / Malad
              </div>
            </div>

            <div className="md:col-span-5 grid grid-cols-1 gap-6">
              <div className="relative h-[280px] rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="/dining1.jpeg"
                  alt="Custom travertine dining table"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-wider text-white">
                  Monolithic Travertine
                </div>
              </div>

              <div className="relative h-[280px] rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="/entrancedoor1.jpeg"
                  alt="Teak fluted door craftsmanship"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-wider text-white">
                  Hand-Milled Teak Joinery
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The 5-Step Process Section */}
        <section className="bg-white py-24 md:py-32 px-6 md:px-12 border-y border-zinc-200">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-16">
              <span className="text-xs uppercase tracking-[0.3em] text-[#9e7d38] font-semibold block mb-2">
                (The Protocol)
              </span>
              <h2 className="text-4xl md:text-5xl font-light tracking-tight text-zinc-900">
                Our 5-Step{" "}
                <span className="font-serif italic text-zinc-600">
                  Turnkey Process
                </span>
              </h2>
              <p className="text-zinc-600 font-light mt-3 text-sm md:text-base">
                From initial spatial audit to ceremonial key handover, every milestone is orchestrated with zero cost variance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              {processSteps.map((step, idx) => (
                <div
                  key={step.step}
                  className="bg-[#f7f6f2] p-8 rounded-2xl border border-zinc-200 flex flex-col justify-between hover:shadow-lg transition-all duration-300"
                >
                  <div>
                    <span className="text-3xl font-mono text-[#9e7d38] font-light block mb-4">
                      {step.step}
                    </span>
                    <h3 className="text-xl font-medium text-zinc-900 tracking-tight mb-3">
                      {step.title}
                    </h3>
                    <p className="text-zinc-600 font-light text-xs leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-zinc-300/60 text-[10px] uppercase tracking-widest text-zinc-400 font-mono">
                    PHASE 0{idx + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Studio Material Library in Malad */}
        <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs uppercase tracking-[0.3em] text-[#9e7d38] font-semibold block mb-2">
                (The Material Library)
              </span>
              <h2 className="text-4xl md:text-5xl font-light tracking-tight text-zinc-900 leading-tight">
                Curating Slabs, Veneers &amp; Textiles in Malad West.
              </h2>
              <p className="text-zinc-600 font-light text-sm md:text-base mt-6 leading-relaxed">
                We believe you cannot design tactile homes through PDF catalogs alone. At our studio on Marve Road, clients touch and feel hand-selected Italian Statuario, smoked European veneers, Belgian linen drapery, and cast brass hardware before final approval.
              </p>
              <div className="mt-8 flex flex-col gap-3 text-xs text-zinc-700">
                <div className="flex items-center gap-2">
                  <span className="text-[#9e7d38]">✔</span>
                  <span>Direct marble quarry sourcing (zero middleman markup)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#9e7d38]">✔</span>
                  <span>Mumbai coastal humidity-resistant core materials (BWP Marine Ply)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#9e7d38]">✔</span>
                  <span>Acoustic wall systems tested for maximum decibel reduction</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/showcase1.jpeg"
                  alt="Backlit architectural vitrine"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/wallpaper1.jpeg"
                  alt="Artisan textured wallpaper and veneer swatches"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Studio Location & Map Banner */}
        <section className="bg-zinc-950 text-white py-20 px-6 md:px-12 border-t border-white/10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-medium block mb-2">
                (Visit Kimaya Studio)
              </span>
              <h3 className="text-3xl md:text-4xl font-light">
                {studioInfo.address.line2}, Mumbai
              </h3>
              <p className="text-zinc-400 font-light text-sm mt-2 max-w-lg">
                {studioInfo.address.full}
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href={studioInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#c5a059] text-black hover:bg-[#d8b56f] px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
              >
                Open Google Maps Directions ↗
              </a>
              <Link
                href="/contact"
                className="border border-white/30 hover:border-white text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-colors"
              >
                Schedule Appointment
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

