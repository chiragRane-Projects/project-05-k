"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { studioPillars } from "@/data/studio";

export default function Philosophy() {
  return (
    <section className="bg-[#0d0d0f] py-24 md:py-32 px-6 md:px-12 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-medium">
            (The Philosophy)
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mt-3">
            Our Architectural{" "}
            <span className="font-serif italic text-gold-gradient">
              DNA
            </span>
          </h2>
          <p className="text-zinc-400 font-light text-sm md:text-base mt-4">
            Every line drawn in our Malad studio is guided by three non-negotiable principles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {studioPillars.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              viewport={{ once: true }}
              className="group flex flex-col bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden hover:border-[#c5a059]/40 transition-colors duration-500"
            >
              {/* Image Container */}
              <div className="aspect-[4/5] overflow-hidden relative">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-all duration-700 brightness-90 group-hover:brightness-100"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0f] via-transparent to-transparent opacity-80" />
                <span className="absolute top-5 left-5 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono tracking-wider text-[#c5a059] border border-white/10">
                  PILLAR 0{index + 1}
                </span>
                <p className="absolute bottom-6 left-6 right-6 text-2xl font-light text-white">
                  {item.title}
                </p>
              </div>

              {/* Text Description */}
              <div className="p-6">
                <p className="text-zinc-400 font-light leading-relaxed text-sm">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
