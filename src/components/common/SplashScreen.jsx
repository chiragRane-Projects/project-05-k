"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function SplashScreen({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Check if user already saw splash screen this session
    const hasSeenSplash = sessionStorage.getItem("kimaya_splash_seen");
    if (hasSeenSplash) {
      setIsVisible(false);
      if (onComplete) onComplete();
      return;
    }

    // Progress animation (0 to 100% over 2.2s)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    // Complete splash screen after 2.6 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem("kimaya_splash_seen", "true");
      if (onComplete) onComplete();
    }, 2600);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsVisible(false);
    sessionStorage.setItem("kimaya_splash_seen", "true");
    if (onComplete) onComplete();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="splash-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -30,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0a0a0c] text-white px-6 overflow-hidden select-none"
        >
          {/* Subtle Ambient Golden Glow */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: [0.9, 1.15, 1],
              opacity: [0.2, 0.4, 0.25],
            }}
            transition={{
              duration: 2.4,
              ease: "easeInOut",
              repeat: Infinity,
            }}
            className="absolute w-96 h-96 rounded-full bg-gradient-to-tr from-[#c5a059]/30 via-[#d4af37]/20 to-transparent blur-3xl pointer-events-none"
          />

          {/* Logo Container */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Animated Logo Frame */}
            <motion.div
              initial={{ scale: 0.75, opacity: 0, filter: "blur(8px)" }}
              animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden shadow-2xl border border-[#c5a059]/30 p-1 bg-black/40 backdrop-blur-sm"
            >
              <Image
                src="/logo.jpg"
                alt="Kimaya Interiors Monogram"
                fill
                priority
                className="object-cover rounded-xl"
              />
              {/* Shimmer sweep */}
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "200%" }}
                transition={{ duration: 1.6, delay: 0.6, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
              />
            </motion.div>

            {/* Studio Name Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="text-center mt-6"
            >
              <h1 className="text-2xl md:text-3xl font-light tracking-[0.35em] uppercase text-zinc-100">
                Kimaya
              </h1>
              <p className="text-[10px] md:text-xs uppercase tracking-[0.45em] text-[#c5a059] font-medium mt-1">
                Interior Design Studio
              </p>
              <span className="text-[9px] uppercase tracking-[0.3em] text-zinc-500 block mt-2">
                Malad • Mumbai
              </span>
            </motion.div>

            {/* Elegant Minimal Progress Bar */}
            <div className="w-48 md:w-60 mt-10">
              <div className="h-[2px] w-full bg-zinc-800/80 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#9e7d38] via-[#c5a059] to-[#f7e2a9]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
              <div className="flex justify-between items-center text-[9px] text-zinc-500 font-mono tracking-wider mt-2">
                <span>ARCHITECTURAL PURSUIT</span>
                <span>{progress}%</span>
              </div>
            </div>
          </div>

          {/* Quick Skip button in corner */}
          <button
            onClick={handleSkip}
            className="absolute bottom-8 text-[10px] uppercase tracking-widest text-zinc-600 hover:text-zinc-300 transition-colors py-2 px-4"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

