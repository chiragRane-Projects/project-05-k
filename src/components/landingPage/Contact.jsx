"use client";
import React, { useState } from "react";
import Image from "next/image";
import { studioInfo } from "@/data/studio";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    propertyType: "3BHK Residence",
    location: "Malad West",
    timeline: "Next 1-2 Months",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const text = `Hello Kimaya Interiors! 🏛️%0A%0A*Name:* ${encodeURIComponent(
      formData.name
    )}%0A*Phone:* ${encodeURIComponent(formData.phone)}%0A*Email:* ${encodeURIComponent(
      formData.email
    )}%0A*Property Type:* ${encodeURIComponent(
      formData.propertyType
    )}%0A*Location in Mumbai:* ${encodeURIComponent(
      formData.location
    )}%0A*Target Timeline:* ${encodeURIComponent(
      formData.timeline
    )}%0A*Message / Vision:* ${encodeURIComponent(formData.message)}`;

    window.open(`https://wa.me/${studioInfo.phoneRaw}?text=${text}`, "_blank");
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="grid grid-cols-1 lg:grid-cols-12 bg-[#0a0a0c] text-white min-h-[750px] border-t border-white/10"
    >
      {/* Left Column: 60% visual weight with studio details */}
      <div className="lg:col-span-5 relative p-8 md:p-16 lg:p-20 flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/livingroom2.jpeg"
            alt="Kimaya Interiors Studio backdrop"
            fill
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/80 to-transparent" />
        </div>

        <div className="relative z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-medium block mb-2">
            (Studio Consultation)
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mt-2">
            Let&apos;s Design Your{" "}
            <span className="font-serif italic text-gold-gradient">
              Next Chapter
            </span>
          </h2>
          <p className="text-zinc-400 font-light text-sm md:text-base mt-4 leading-relaxed">
            Whether you hold keys to a raw bare-shell apartment or are planning a
            turnkey architectural transformation, our Malad studio is ready to
            bring your vision to reality.
          </p>
        </div>

        {/* Studio Info Card */}
        <div className="relative z-10 pt-12 space-y-4 text-xs font-light">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="text-white font-medium block uppercase tracking-wider text-[11px]">
              Studio Address
            </span>
            <p className="text-zinc-300 mt-1 leading-relaxed">
              {studioInfo.address.full}
            </p>
            <a
              href={studioInfo.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c5a059] hover:underline uppercase tracking-wider text-[10px] font-semibold mt-2 inline-block"
            >
              Get Directions on Google Maps ↗
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href={`tel:${studioInfo.phoneRaw}`}
              className="flex-1 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#c5a059] text-zinc-300 hover:text-white transition-colors"
            >
              <span className="text-zinc-500 uppercase tracking-widest text-[9px] block">
                Direct Studio Line
              </span>
              <span className="font-mono text-xs">{studioInfo.phone}</span>
            </a>

            <a
              href={`mailto:${studioInfo.email}`}
              className="flex-1 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#c5a059] text-zinc-300 hover:text-white transition-colors"
            >
              <span className="text-zinc-500 uppercase tracking-widest text-[9px] block">
                Email Studio
              </span>
              <span className="text-xs">{studioInfo.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Right Column: 40% Interactive Consultation Form */}
      <div className="lg:col-span-7 bg-[#121216] p-8 md:p-16 lg:p-20 flex flex-col justify-center border-l border-white/5">
        <div className="max-w-xl mx-auto w-full">
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#c5a059]">
            INITIAL PROJECT INQUIRY
          </span>
          <h3 className="text-2xl md:text-3xl font-light text-white mt-1 mb-8">
            Tell us about your property
          </h3>

          <form onSubmit={handleWhatsApp} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 block mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#c5a059] transition-colors"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 block mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#c5a059] transition-colors"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 block mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="rahul@example.com"
                  className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#c5a059] transition-colors"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 block mb-1">
                  Property Typology
                </label>
                <select
                  className="w-full bg-[#1c1c22] border border-white/15 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a059] transition-colors"
                  value={formData.propertyType}
                  onChange={(e) =>
                    setFormData({ ...formData, propertyType: e.target.value })
                  }
                >
                  <option value="2BHK Residence">2BHK Luxury Residence</option>
                  <option value="3BHK Residence">3BHK Luxury Residence</option>
                  <option value="4BHK / Duplex Penthouse">4BHK / Duplex Penthouse</option>
                  <option value="Independent Villa">Independent Villa</option>
                  <option value="Commercial / Boutique Studio">Commercial / Creative Studio</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 block mb-1">
                  Location in Mumbai
                </label>
                <input
                  type="text"
                  placeholder="e.g. Malad West, Borivali, Bandra"
                  className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#c5a059] transition-colors"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 block mb-1">
                  Target Handover Timeline
                </label>
                <select
                  className="w-full bg-[#1c1c22] border border-white/15 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a059] transition-colors"
                  value={formData.timeline}
                  onChange={(e) =>
                    setFormData({ ...formData, timeline: e.target.value })
                  }
                >
                  <option value="Immediate (Site Ready)">Immediate (Site Ready)</option>
                  <option value="Within 1-2 Months">Within 1-2 Months</option>
                  <option value="Within 3-6 Months">Within 3-6 Months</option>
                  <option value="Possession in 6+ Months">Possession in 6+ Months</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 block mb-1">
                Project Notes / Specific Vision
              </label>
              <textarea
                rows="3"
                placeholder="Mention square footage, specific requirements (e.g. open kitchen, Vastu alignment, soundproofing)..."
                className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#c5a059] transition-colors resize-none"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#c5a059] text-black py-4 font-semibold uppercase tracking-[0.2em] text-xs hover:bg-[#d8b56f] transition-all rounded-lg shadow-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Connect on WhatsApp Studio</span>
              <span>↗</span>
            </button>

            <p className="text-[11px] text-zinc-500 text-center font-light">
              Direct connection with Principal Designer {studioInfo.founder}. No spam guaranteed.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
