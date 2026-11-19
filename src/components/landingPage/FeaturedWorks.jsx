"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function FeaturedWorks() {
  const featured = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <section id="projects" className="bg-[#f7f6f2] text-zinc-950 py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#9e7d38] font-semibold block mb-2">
              (Curated Works)
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-zinc-900">
              Selected{" "}
              <span className="font-serif italic text-zinc-600">
                Architectural Portfolios
              </span>
            </h2>
          </div>
          <Link
            href="/projects"
            className="group flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] border-b border-black pb-1 hover:text-[#9e7d38] hover:border-[#9e7d38] transition-colors"
          >
            <span>View All Works (6)</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {/* 60% Visual Grid - Luneo & Decore Asymmetric Editorial Structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
          {featured.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className={`group flex flex-col ${
                idx % 2 === 1 ? "md:translate-y-12" : ""
              }`}
            >
              <Link href={`/projects/${project.slug}`} className="block">
                {/* Image Container with Luxury Aspect Ratio */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-zinc-200 shadow-xl group-hover:shadow-2xl transition-all duration-700">
                  <Image
                    src={project.coverImage}
                    alt={`${project.title} - ${project.location} by Kimaya Interiors`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-500" />

                  {/* Corner Badge */}
                  <div className="absolute top-5 left-5 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-widest text-white font-medium border border-white/10">
                    {project.area}
                  </div>

                  <div className="absolute bottom-5 right-5 bg-white text-black w-10 h-10 rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-xl group-hover:scale-110">
                    ↗
                  </div>
                </div>

                {/* Project Metadata */}
                <div className="mt-6 flex justify-between items-start">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#9e7d38] font-semibold">
                      {project.category} • {project.location}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-light tracking-tight text-zinc-900 mt-1 group-hover:text-[#9e7d38] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-zinc-600 font-light text-xs md:text-sm mt-1 line-clamp-1">
                      {project.subtitle}
                    </p>
                  </div>
                  <span className="text-xs font-mono border border-zinc-300 rounded-full px-3 py-1 text-zinc-600 mt-2">
                    {project.year}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
