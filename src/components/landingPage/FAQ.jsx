"use client";
import React, { useState } from "react";
import { studioFaqs, studioInfo } from "@/data/studio";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-[#f7f6f2] text-zinc-950 border-t border-zinc-200">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#9e7d38] font-semibold block mb-2">
            (Clarity &amp; Confidence)
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-zinc-900">
            Frequently Asked{" "}
            <span className="font-serif italic text-zinc-600">Questions</span>
          </h2>
          <p className="text-zinc-600 font-light text-sm mt-3">
            Everything you need to know about partnering with Kimaya Interiors for your Mumbai home.
          </p>
        </div>

        <div className="space-y-4">
          {studioFaqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex justify-between items-center text-left py-6 px-6 md:px-8 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg md:text-xl font-light tracking-tight text-zinc-900 pr-6">
                    {faq.q}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full border border-zinc-300 flex items-center justify-center text-sm font-mono transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? "rotate-45 bg-black text-white border-black" : "text-zinc-600"
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 md:px-8 pb-6 pt-0 text-zinc-600 font-light leading-relaxed text-sm md:text-base border-t border-zinc-100">
                    <p className="pt-4">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Callout */}
        <div className="text-center mt-12 text-xs text-zinc-500">
          Have a specific floor plan or project inquiry?{" "}
          <a
            href={`https://wa.me/${studioInfo.phoneRaw}?text=Hello%20Kimaya%20Interiors!%20I%20have%20a%20question%20regarding%20my%20property.`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9e7d38] font-semibold underline underline-offset-4 hover:text-black"
          >
            Chat with us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
