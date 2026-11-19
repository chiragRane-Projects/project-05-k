import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { testimonials, studioStats } from "@/data/testimonials";
import { studioInfo } from "@/data/studio";

export const metadata = {
  title: "Client Stories & Verified Reviews",
  description:
    "Read genuine reviews and experiences from homeowners across Malad, Borivali, and Mumbai who trusted Kimaya Interiors with their turnkey homes.",
};

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#f7f6f2] text-zinc-950 min-h-screen pt-36 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#9e7d38] font-semibold block mb-3">
              (Client Trust)
            </span>
            <h1 className="text-5xl md:text-7xl font-light tracking-tight text-zinc-900 leading-[0.95]">
              Real Stories.
              <br />
              <span className="font-serif italic text-zinc-600">
                Enduring Partnerships.
              </span>
            </h1>
            <p className="text-zinc-600 font-light text-base md:text-lg mt-6 leading-relaxed">
              Every home we build is a multi-month collaboration. Here is what Mumbai homeowners share about the precision, transparency, and calm of working with Kimaya.
            </p>
          </div>

          {/* Stats Ribbon */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl bg-white border border-zinc-200 shadow-sm mb-16">
            {studioStats.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-3xl md:text-5xl font-light tracking-tight text-zinc-900">
                  {stat.value}
                </span>
                <span className="text-xs uppercase tracking-wider text-zinc-500 mt-2 font-mono">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Testimonial Cards - 60% Visual Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-zinc-200 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
              >
                {/* 60% Image of the actual client's residence */}
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-200">
                  <Image
                    src={item.image}
                    alt={item.project}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md px-3.5 py-1 rounded-full text-[10px] uppercase tracking-wider text-white">
                    {item.project}
                  </div>
                  <div className="absolute top-4 right-4 bg-[#c5a059] text-black px-2.5 py-1 rounded-full text-xs font-bold">
                    {"★".repeat(item.rating)}
                  </div>
                </div>

                <div className="p-8 flex flex-col justify-between flex-1">
                  <blockquote className="text-zinc-700 font-light text-base md:text-lg leading-relaxed italic mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>

                  <div className="pt-6 border-t border-zinc-100 flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-medium text-zinc-900">
                        {item.client}
                      </h3>
                      <p className="text-xs text-zinc-500 font-mono mt-0.5">
                        {item.location}
                      </p>
                    </div>
                    <span className="text-xs border border-zinc-300 rounded-full px-3 py-1 font-mono text-zinc-500">
                      {item.year}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Consultation Banner */}
          <div className="mt-20 p-10 md:p-14 rounded-3xl bg-zinc-950 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-medium block mb-2">
                (Experience The Kimaya Difference)
              </span>
              <h3 className="text-3xl font-light">
                Ready to transform your Mumbai home?
              </h3>
              <p className="text-zinc-400 font-light text-sm mt-1">
                Schedule a consultation at our Malad West studio.
              </p>
            </div>
            <Link
              href="/contact"
              className="bg-[#c5a059] text-black hover:bg-[#d8b56f] px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex-shrink-0"
            >
              Start Your Project ↗
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

