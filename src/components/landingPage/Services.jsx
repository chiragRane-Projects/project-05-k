"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { studioInfo } from "@/data/studio";

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  return (
    <section
      id="services"
      className="bg-white text-zinc-950 py-24 md:py-32 px-6 md:px-12 border-t border-zinc-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#9e7d38] font-semibold block mb-2">
              (Capabilities)
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">
              Design Services{" "}
              <span className="font-serif italic text-zinc-600">
                Tailored to You
              </span>
            </h2>
          </div>
          <p className="text-zinc-600 font-light text-sm max-w-sm">
            From initial spatial architecture and Vastu alignment to turnkey site execution and material curation.
          </p>
        </div>

        {/* Services List with Hover Image Reveal */}
        <div className="flex flex-col">
          {services.map((service, index) => (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredIndex(index)}
              className="group border-t border-zinc-200 py-10 md:py-12 flex flex-col lg:flex-row justify-between items-start gap-8 hover:bg-[#faf9f6] transition-colors duration-500 px-4 md:px-6 rounded-xl"
            >
              {/* Left Column: Number & Title */}
              <div className="lg:w-1/3 flex items-start gap-6">
                <span className="text-xs font-mono text-[#9e7d38] font-semibold tracking-wider pt-1">
                  ({service.number})
                </span>
                <div>
                  <h3 className="text-2xl md:text-3xl font-light tracking-tight group-hover:translate-x-2 transition-transform duration-500">
                    {service.title}
                  </h3>
                  <span className="text-xs uppercase tracking-widest text-zinc-400 block mt-1 font-mono">
                    {service.stat}
                  </span>
                </div>
              </div>

              {/* Middle Column: Description & Deliverables */}
              <div className="lg:w-5/12 flex flex-col gap-4">
                <p className="text-zinc-600 font-light leading-relaxed text-sm md:text-base">
                  {service.desc}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {service.deliverables.slice(0, 3).map((item, i) => (
                    <span
                      key={i}
                      className="text-[11px] bg-zinc-100 text-zinc-700 px-3 py-1 rounded-full border border-zinc-200"
                    >
                      • {item}
                    </span>
                  ))}
                </div>
                <div className="pt-2">
                  <a
                    href={`https://wa.me/${studioInfo.phoneRaw}?text=Hello%20Kimaya%20Interiors!%20I%20am%20interested%20in%20${encodeURIComponent(service.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-black group-hover:text-[#9e7d38] transition-colors"
                  >
                    <span>Inquire About This Service</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Visual Preview */}
              <div className="lg:w-1/4 w-full h-48 lg:h-36 relative rounded-xl overflow-hidden shadow-md">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>
            </div>
          ))}
          <div className="border-t border-zinc-200" />
        </div>
      </div>
    </section>
  );
}
