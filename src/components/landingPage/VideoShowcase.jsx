"use client";
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";

const videoTours = [
  {
    id: "tour-1",
    title: "Cinematic Walkthrough: The Malad Penthouse",
    src: "/housetour1.mp4",
    poster: "/livingroom2.jpeg",
    subtitle: "3,450 sq. ft Duplex Residence • Handed Over Jan 2025",
    highlight: "Double-height living pavilion, acoustic paneling & custom marble hearth",
  },
  {
    id: "tour-2",
    title: "The Palm Spring Residence Tour",
    src: "/housetour2.mp4",
    poster: "/bedroom1.jpeg",
    subtitle: "2,200 sq. ft Luxury 3BHK • Turnkey Execution",
    highlight: "Concealed ambient cove illumination, Japanese fluted joinery & ensuite spa",
  },
];

export default function VideoShowcase() {
  const [activeTour, setActiveTour] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const current = videoTours[activeTour];

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleSelectTour = (idx) => {
    setActiveTour(idx);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <section className="bg-[#0a0a0c] text-white py-24 md:py-32 px-6 md:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#c5a059] font-medium block mb-2">
              (Cinematic Walkthroughs)
            </span>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight">
              Experience Our Spaces{" "}
              <span className="font-serif italic text-zinc-300">in Motion</span>
            </h2>
            <p className="text-zinc-400 font-light mt-2 text-sm md:text-base max-w-lg">
              Explore the tactile reality of our completed projects in Malad and Mumbai through direct site videography.
            </p>
          </div>

          {/* Tour Selection Buttons */}
          <div className="flex gap-2">
            {videoTours.map((tour, idx) => (
              <button
                key={tour.id}
                onClick={() => handleSelectTour(idx)}
                className={`text-xs uppercase tracking-wider px-5 py-2.5 rounded-full transition-all duration-300 ${
                  activeTour === idx
                    ? "bg-[#c5a059] text-black font-semibold shadow-md"
                    : "bg-white/5 text-zinc-400 hover:text-white border border-white/10"
                }`}
              >
                Tour {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Video Player Frame */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black group">
          <video
            ref={videoRef}
            src={current.src}
            poster={current.poster}
            playsInline
            muted={isMuted}
            loop
            className="w-full h-full object-cover"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />

          {/* Dark Overlay Gradient for Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

          {/* Center Play / Pause Floating Trigger */}
          <button
            onClick={togglePlay}
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#c5a059]/90 hover:bg-[#c5a059] text-black flex items-center justify-center transition-all duration-300 shadow-2xl z-20 ${
              isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100 scale-100"
            }`}
            aria-label={isPlaying ? "Pause Video" : "Play Walkthrough"}
          >
            {isPlaying ? (
              <span className="text-xl font-bold">❚❚</span>
            ) : (
              <span className="text-2xl ml-1 font-bold">▶</span>
            )}
          </button>

          {/* Video Metadata & Controls Overlay */}
          <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pointer-events-auto">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a059] font-medium block">
                {current.subtitle}
              </span>
              <h3 className="text-xl md:text-2xl font-light text-white mt-1">
                {current.title}
              </h3>
              <p className="text-zinc-400 text-xs mt-1 max-w-md hidden sm:block">
                {current.highlight}
              </p>
            </div>

            {/* Audio Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={toggleMute}
                className="bg-black/60 hover:bg-black backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
              >
                <span>{isMuted ? "🔇 Unmute" : "🔊 Muted"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

