import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { journalArticles } from "@/data/journal";

export async function generateStaticParams() {
  return journalArticles.map((a) => ({
    slug: a.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = journalArticles.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: `${article.title} | Kimaya Interiors Journal`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [
        {
          url: article.coverImage,
          width: 1200,
          height: 800,
          alt: article.title,
        },
      ],
    },
  };
}

export default async function JournalArticlePage({ params }) {
  const { slug } = await params;
  const article = journalArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="bg-[#f7f6f2] text-zinc-950 min-h-screen pt-36 pb-24">
        <article className="max-w-4xl mx-auto px-6 md:px-12">
          {/* Breadcrumb */}
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#9e7d38] font-semibold hover:underline mb-8"
          >
            <span>← Back to Journal</span>
          </Link>

          <div className="flex items-center gap-3 text-xs text-zinc-500 font-mono mb-4 uppercase tracking-wider">
            <span>{article.category}</span>
            <span>•</span>
            <span>{article.date}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-zinc-900 leading-[1.08] mb-8">
            {article.title}
          </h1>

          <p className="text-xl text-zinc-700 font-light leading-relaxed mb-12 italic border-l-2 border-[#9e7d38] pl-6">
            {article.excerpt}
          </p>

          {/* Cover Image */}
          <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden shadow-2xl mb-14 bg-zinc-200">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Content Body */}
          <div className="prose prose-lg max-w-none text-zinc-700 font-light leading-relaxed space-y-6 text-base sm:text-lg">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Author Byline */}
          <div className="mt-16 pt-8 border-t border-zinc-200 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-zinc-400 block">
                Written By
              </span>
              <span className="text-sm font-medium text-zinc-900">
                {article.author}
              </span>
            </div>
            <Link
              href="/contact"
              className="bg-black text-white hover:bg-[#9e7d38] px-6 py-3 rounded-full text-xs uppercase tracking-wider font-semibold transition-colors"
            >
              Consult the Author →
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

