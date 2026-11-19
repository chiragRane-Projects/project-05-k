import React from "react";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import Contact from "@/components/landingPage/Contact";
import { studioInfo } from "@/data/studio";

export const metadata = {
  title: "Contact & Studio Visit | Malad West, Mumbai",
  description:
    "Schedule an interior design consultation at Kimaya Interiors studio on Marve Road, Malad West, Mumbai. Direct WhatsApp, phone, and project inquiry form.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#0a0a0c] text-white min-h-screen pt-36 pb-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-medium block mb-3">
            (Studio Inquiry)
          </span>
          <h1 className="text-5xl sm:text-7xl font-light tracking-tight text-white leading-[0.95] max-w-3xl">
            Let&apos;s Discuss Your{" "}
            <span className="font-serif italic text-gold-gradient">
              Sanctuary.
            </span>
          </h1>
          <p className="text-zinc-400 font-light text-base md:text-lg mt-4 max-w-xl">
            Visit our studio in Malad West or begin the conversation digitally on WhatsApp. We review all inquiries within 24 hours.
          </p>
        </div>

        {/* Existing High-Converting Contact Component */}
        <Contact />

        {/* Studio Logistics & Map Card */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 md:p-12 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#c5a059] font-semibold block mb-2">
                Studio Address
              </span>
              <p className="text-sm font-light text-zinc-300 leading-relaxed">
                {studioInfo.address.full}
              </p>
              <a
                href={studioInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-xs text-[#c5a059] hover:underline uppercase tracking-wider font-semibold"
              >
                Open in Google Maps ↗
              </a>
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-[#c5a059] font-semibold block mb-2">
                Operating Hours
              </span>
              <p className="text-sm font-light text-zinc-300 leading-relaxed">
                {studioInfo.hours}
              </p>
              <p className="text-xs text-zinc-500 mt-2">
                *Studio visits by prior appointment recommended for uninterrupted designer attention.
              </p>
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-[#c5a059] font-semibold block mb-2">
                Direct Channels
              </span>
              <div className="flex flex-col gap-2 text-sm font-light text-zinc-300">
                <a
                  href={`tel:${studioInfo.phoneRaw}`}
                  className="hover:text-white transition-colors"
                >
                  Phone: {studioInfo.phone}
                </a>
                <a
                  href={`mailto:${studioInfo.email}`}
                  className="hover:text-white transition-colors"
                >
                  Email: {studioInfo.email}
                </a>
                <a
                  href={studioInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c5a059] hover:underline text-xs uppercase tracking-wider font-semibold mt-1"
                >
                  Instagram: @the_kimaya_interior_designer ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

