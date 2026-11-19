import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { projects } from "@/data/projects";
import { studioInfo } from "@/data/studio";

export async function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | ${project.typology} in ${project.location}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Kimaya Interiors`,
      description: project.summary,
      images: [
        {
          url: project.coverImage,
          width: 1200,
          height: 800,
          alt: project.title,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Find next project
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  // Project JSON-LD Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.subtitle,
    image: project.heroImage,
    creator: {
      "@type": "InteriorDesignStudio",
      name: "Kimaya Interiors",
      url: "https://kimayainteriors.com",
    },
    locationCreated: {
      "@type": "Place",
      name: project.location,
    },
    dateCreated: project.year,
    description: project.summary,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="bg-[#f7f6f2] text-zinc-950 min-h-screen">
        {/* Full-bleed Cinematic Hero */}
        <section className="relative min-h-[85vh] w-full flex flex-col justify-end bg-black text-white p-6 md:p-16 overflow-hidden pt-36">
          <div className="absolute inset-0 z-0">
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              className="object-cover brightness-[0.45]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full pb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#c5a059] font-medium hover:underline mb-6"
            >
              <span>← Back to Portfolio</span>
            </Link>

            <span className="text-xs uppercase tracking-[0.3em] text-zinc-400 block mb-2 font-mono">
              {project.typology} • {project.location}
            </span>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-light tracking-tight max-w-4xl leading-[1.02]">
              {project.title}
            </h1>

            <p className="text-zinc-300 font-light text-base md:text-xl mt-4 max-w-2xl leading-relaxed">
              {project.subtitle}
            </p>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 mt-10 border-t border-white/15 text-xs">
              <div>
                <span className="text-zinc-400 uppercase tracking-widest text-[10px] block">
                  Total Floor Area
                </span>
                <span className="text-white font-medium text-base mt-1 block">
                  {project.area}
                </span>
              </div>

              <div>
                <span className="text-zinc-400 uppercase tracking-widest text-[10px] block">
                  Execution Duration
                </span>
                <span className="text-white font-medium text-base mt-1 block">
                  {project.duration}
                </span>
              </div>

              <div>
                <span className="text-zinc-400 uppercase tracking-widest text-[10px] block">
                  Year Completed
                </span>
                <span className="text-white font-medium text-base mt-1 block">
                  {project.year}
                </span>
              </div>

              <div>
                <span className="text-zinc-400 uppercase tracking-widest text-[10px] block">
                  Project Scope
                </span>
                <span className="text-white font-medium text-base mt-1 block truncate">
                  Turnkey Interior
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Narrative & Architectural Vision */}
        <section className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="text-xs uppercase tracking-[0.3em] text-[#9e7d38] font-semibold block mb-3">
                (The Architectural Brief)
              </span>
              <h2 className="text-3xl md:text-4xl font-light tracking-tight leading-snug">
                Where light, silence, and honest materials converge.
              </h2>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6 text-zinc-700 font-light text-base md:text-lg leading-relaxed">
              <p>{project.brief}</p>
              <p className="text-sm text-zinc-600 bg-white p-6 rounded-2xl border border-zinc-200">
                <strong className="text-zinc-900 font-medium block uppercase tracking-wider text-xs mb-1">
                  Scope of Execution:
                </strong>
                {project.scope}
              </p>
            </div>
          </div>

          {/* Curated Material Palette Swatches */}
          {project.palette && (
            <div className="mt-20 pt-16 border-t border-zinc-200">
              <span className="text-xs uppercase tracking-[0.3em] text-[#9e7d38] font-semibold block mb-2">
                (Tactile Materiality)
              </span>
              <h3 className="text-2xl md:text-3xl font-light text-zinc-900 mb-8">
                Curated Finishes &amp; Stone Sourcing
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {project.palette.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex flex-col gap-3"
                  >
                    <div
                      className="w-full h-16 rounded-xl border border-black/10 shadow-inner"
                      style={{ backgroundColor: item.hex }}
                    />
                    <div>
                      <h4 className="text-sm font-medium text-zinc-900">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-zinc-500 mt-0.5">
                        {item.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 60% Visual Gallery - Masonry & Full Bleed */}
        <section className="px-6 md:px-12 max-w-7xl mx-auto pb-24">
          <span className="text-xs uppercase tracking-[0.3em] text-[#9e7d38] font-semibold block mb-8">
            (Photographic Record • 6 Views)
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.gallery.map((img, i) => (
              <div
                key={i}
                className={`relative rounded-2xl overflow-hidden shadow-xl bg-zinc-200 group ${
                  i % 3 === 0 ? "md:col-span-2 aspect-[16/9]" : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                  sizes="(max-width: 1200px) 100vw, 1200px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md px-4 py-1.5 rounded-full text-xs text-white tracking-wider">
                  {img.caption}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Client Testimonial Card */}
        {project.testimonial && (
          <section className="bg-zinc-950 text-white py-24 px-6 md:px-12 border-y border-white/10">
            <div className="max-w-4xl mx-auto text-center">
              <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-medium block mb-6">
                (The Homeowner’s Words)
              </span>
              <blockquote className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-zinc-200 leading-snug">
                &ldquo;{project.testimonial.quote}&rdquo;
              </blockquote>
              <div className="mt-8">
                <p className="text-base font-medium text-white">
                  {project.testimonial.author}
                </p>
                <p className="text-xs text-zinc-400 mt-1 uppercase tracking-wider font-mono">
                  {project.testimonial.designation}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Next Project Footer Bar */}
        <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 border-t border-zinc-200">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-400 block mb-1">
              Next Architectural Case Study
            </span>
            <h3 className="text-3xl font-light text-zinc-900">
              {nextProject.title}
            </h3>
            <p className="text-xs text-zinc-500">{nextProject.location}</p>
          </div>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="bg-black hover:bg-[#9e7d38] text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors shadow-lg"
          >
            View Next Case Study →
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}

