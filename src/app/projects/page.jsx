"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { projects, projectCategories } from "@/data/projects";

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter(
          (p) =>
            p.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
            p.typology.toLowerCase().includes(selectedCategory.toLowerCase())
        );

  return (
    <>
      <Navbar />
      <main className="bg-[#f7f6f2] text-zinc-950 min-h-screen pt-36 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Page Hero Header */}
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#9e7d38] font-semibold block mb-3">
              (Portfolio Archive)
            </span>
            <h1 className="text-5xl md:text-7xl font-light tracking-tight text-zinc-900 leading-[0.95]">
              Curated Living.
              <br />
              <span className="font-serif italic text-zinc-600">
                Architectural Portfolios.
              </span>
            </h1>
            <p className="text-zinc-600 font-light text-base md:text-lg mt-6 leading-relaxed">
              Explore our completed residential penthouses, luxury apartments, and
              curated dining galleries across Malad, Borivali, Bandra, and Mumbai.
            </p>
          </div>

          {/* Typology Filter Bar */}
          <div className="flex flex-wrap gap-2.5 pb-12 border-b border-zinc-200 mb-14">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs uppercase tracking-[0.15em] px-5 py-2.5 rounded-full transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-zinc-950 text-white font-medium shadow-md"
                    : "bg-white text-zinc-600 hover:text-black border border-zinc-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 60% Visual Project Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group flex flex-col"
              >
                <Link href={`/projects/${project.slug}`} className="block">
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-200 shadow-md group-hover:shadow-2xl transition-all duration-700">
                    <Image
                      src={project.coverImage}
                      alt={`${project.title} - ${project.location} by Kimaya Interiors`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-30 group-hover:opacity-10 transition-opacity" />

                    {/* Tags */}
                    <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase tracking-wider text-white">
                      {project.area}
                    </div>

                    <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono tracking-wider text-zinc-300">
                      {project.year}
                    </div>

                    <div className="absolute bottom-4 right-4 bg-white text-black w-10 h-10 rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-xl group-hover:scale-110">
                      ↗
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs text-[#9e7d38] font-semibold uppercase tracking-wider">
                      <span>{project.typology}</span>
                      <span className="text-zinc-500 font-light">{project.duration}</span>
                    </div>
                    <h2 className="text-2xl font-light tracking-tight text-zinc-900 mt-1 group-hover:text-[#9e7d38] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-zinc-500 text-xs mt-1">
                      {project.location}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="py-20 text-center text-zinc-500">
              No projects found in this category.
            </div>
          )}

          {/* Bottom Custom Brief CTA */}
          <div className="mt-24 p-10 md:p-16 rounded-3xl bg-zinc-950 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-8 shadow-2xl">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-medium block mb-2">
                (Have a Floor Plan?)
              </span>
              <h3 className="text-3xl md:text-4xl font-light">
                Bring your drawings to our Malad studio.
              </h3>
              <p className="text-zinc-400 font-light text-sm mt-2 max-w-lg">
                We offer comprehensive spatial audits, 3D daylight modeling, and fixed BOQ estimations for discerning homeowners.
              </p>
            </div>
            <Link
              href="/contact"
              className="bg-[#c5a059] hover:bg-[#d8b56f] text-black px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex-shrink-0"
            >
              Book Studio Consultation ↗
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

