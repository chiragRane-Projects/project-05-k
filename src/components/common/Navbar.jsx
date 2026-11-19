"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { studioInfo } from "@/data/studio";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Projects", href: "/projects" },
    { label: "Studio", href: "/studio" },
    { label: "Services", href: "/#services" },
    { label: "Journal", href: "/journal" },
    { label: "Stories", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ];

  const isDarkHero = pathname === "/" || pathname === "/contact";

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#0d0d0f]/90 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-2xl"
            : "bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 md:w-10 md:h-10 rounded-lg overflow-hidden border border-[#c5a059]/40 bg-black/60 group-hover:border-[#c5a059] transition-colors duration-300">
              <Image
                src="/logo.jpg"
                alt="Kimaya Interiors"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-medium tracking-[0.22em] text-sm md:text-base uppercase group-hover:text-[#c5a059] transition-colors">
                Kimaya
              </span>
              <span className="text-zinc-400 text-[9px] uppercase tracking-[0.3em] font-light">
                Interiors • Mumbai
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.22em] font-light transition-all duration-300 relative py-1 ${
                    isActive
                      ? "text-[#c5a059] font-medium"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#c5a059]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Consultation CTA & Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 border border-[#c5a059]/60 hover:border-[#c5a059] text-white hover:text-black bg-white/5 hover:bg-[#c5a059] px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-500 shadow-sm"
            >
              <span>Consultation</span>
              <span className="text-xs">↗</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between items-end">
                <span
                  className={`h-[1.5px] bg-white transition-all duration-300 ${
                    mobileMenuOpen ? "w-6 rotate-45 translate-y-2" : "w-6"
                  }`}
                />
                <span
                  className={`h-[1.5px] bg-[#c5a059] transition-all duration-300 ${
                    mobileMenuOpen ? "opacity-0" : "w-4"
                  }`}
                />
                <span
                  className={`h-[1.5px] bg-white transition-all duration-300 ${
                    mobileMenuOpen ? "w-6 -rotate-45 -translate-y-2" : "w-5"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#0a0a0c]/98 backdrop-blur-2xl flex flex-col justify-between pt-28 pb-10 px-8 text-white lg:hidden"
          >
            <div className="flex flex-col gap-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#c5a059] font-semibold">
                (Navigation)
              </span>
              <div className="flex flex-col gap-4">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-3xl font-light tracking-tight hover:text-[#c5a059] transition-colors flex items-baseline justify-between border-b border-white/5 pb-3"
                    >
                      <span>{link.label}</span>
                      <span className="text-xs text-zinc-500 font-mono">0{idx + 1}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Mobile Footer Meta */}
            <div className="flex flex-col gap-4 pt-6 border-t border-white/10 text-xs text-zinc-400">
              <div className="flex flex-col gap-1">
                <span className="text-white font-medium uppercase tracking-wider text-[11px]">
                  Studio Address:
                </span>
                <p className="text-zinc-400 font-light text-[11px] leading-relaxed">
                  {studioInfo.address.full}
                </p>
              </div>

              <div className="flex justify-between items-center pt-2">
                <a
                  href={`tel:${studioInfo.phoneRaw}`}
                  className="text-[#c5a059] uppercase tracking-wider text-[11px] font-medium"
                >
                  Call: {studioInfo.phone}
                </a>
                <a
                  href={studioInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white uppercase tracking-wider text-[11px]"
                >
                  Instagram ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

