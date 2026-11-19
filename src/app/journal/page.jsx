import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { journalArticles } from "@/data/journal";

export const metadata = {
  title: "The Journal | Architecture & Interior Insights",
  description:
    "Design perspectives, material guides, and architectural essays on luxury residential living in Mumbai by Kimaya Interiors.",
};

export default function JournalPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#f7f6f2] text-zinc-950 min-h-screen pt-36 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#9e7d38] font-semibold block mb-3">
              (Editorial Journal)
            </span>
            <h1 className="text-5xl md:text-7xl font-light tracking-tight text-zinc-900 leading-[0.95]">
              Spatial Perspectives.
              <br />
              <span className="font-serif italic text-zinc-600">
                Design &amp; Materiality.
              </span>
            </h1>
            <p className="text-zinc-600 font-light text-base md:text-lg mt-6 leading-relaxed">
              Essays, technical insights, and architectural musings from our Malad studio on curating calm in modern Mumbai homes.
            </p>
          </div>

          {/* Articles Grid - 60% Visual Weight */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {journalArticles.map((article, idx) => (
              <article
                key={article.slug}
                className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-zinc-200 shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <Link href={`/journal/${article.slug}`} className="block">
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-200">
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md px-3.5 py-1 rounded-full text-[10px] uppercase tracking-wider text-white">
                      {article.category}
                    </div>
                  </div>

                  <div className="p-8 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center gap-3 text-xs text-zinc-400 font-mono mb-3">
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-light tracking-tight text-zinc-900 group-hover:text-[#9e7d38] transition-colors leading-snug">
                        {article.title}
                      </h2>
                      <p className="text-zinc-600 font-light text-sm mt-4 line-clamp-3 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-zinc-100 flex items-center justify-between">
                      <span className="text-xs uppercase tracking-widest text-[#9e7d38] font-semibold">
                        Read Essay →
                      </span>
                      <span className="text-xs text-zinc-400 font-mono">
                        {article.author}
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

