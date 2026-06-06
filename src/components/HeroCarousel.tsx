import { useEffect } from "react";

interface HeroCarouselProps {
  onDiscoverClick?: () => void;
}

const CAROU_IMAGES = [
  "https://image.noelshack.com/fichiers/2026/23/6/1780744057-chatgpt-image-6-juin-2026-13-07-07.jpg",
  "https://image.noelshack.com/fichiers/2026/23/6/1780744057-chatgpt-image-6-juin-2026-13-02-22.jpg",
  "https://image.noelshack.com/fichiers/2026/23/6/1780744057-chatgpt-image-6-juin-2026-13-00-28.jpg",
  "https://image.noelshack.com/fichiers/2026/23/6/1780744384-chatgpt-image-6-juin-2026-13-12-57.jpg",
  "https://image.noelshack.com/fichiers/2026/23/6/1780744555-chatgpt-image-6-juin-2026-13-15-47.jpg",
  "https://image.noelshack.com/fichiers/2026/23/6/1780746199-chatgpt-image-6-juin-2026-13-43-13.jpg"
];

export default function HeroCarousel({ onDiscoverClick }: HeroCarouselProps) {
  // Duplicating the list ensures that the width of the marquee track matches the animated viewport offsets perfectly.
  const doubleImages = [...CAROU_IMAGES, ...CAROU_IMAGES];

  return (
    <section
      id="accueil"
      className="relative w-full bg-gradient-to-b from-[#001D56] via-[#051026] to-[#0A0D14] overflow-hidden pt-28 pb-12 flex flex-col justify-center border-b border-blue-950/40"
    >
      {/* Stadium spotlight glow effect in background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/15 rounded-full blur-[100px] pointer-events-none z-0" />
      
      {/* Modern Football pitch element overlay (Subtle strategic field graphics) */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none z-0">
        <div className="absolute inset-x-4 md:inset-x-8 inset-y-6 md:inset-y-12 border-2 border-white rounded-lg">
          {/* Halfway line */}
          <div className="absolute inset-y-0 left-1/2 w-0.5 bg-white -translate-x-1/2" />
          {/* Center Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 md:w-56 h-36 md:h-56 border-2 border-white rounded-full" />
          {/* Center Spot */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full" />
          {/* Left Penalty Area */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-16 md:w-28 h-32 md:h-64 border-2 border-l-0 border-white" />
          {/* Right Penalty Area */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-16 md:w-28 h-32 md:h-64 border-2 border-r-0 border-white" />
        </div>
      </div>

      {/* Soft overlay gradients on both ends of the viewport to fade out edges nicely */}
      <div className="absolute inset-y-0 left-0 w-8 md:w-32 bg-gradient-to-r from-[#001035] via-[#051026]/90 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-8 md:w-32 bg-gradient-to-l from-[#001035] via-[#051026]/90 to-transparent pointer-events-none z-10" />

      {/* Marquee Track Container */}
      <div className="w-full overflow-hidden flex py-4 z-10">
        <div className="animate-marquee gap-5 md:gap-7 hover:[animation-play-state:paused] transition-all duration-300">
          {doubleImages.map((src, idx) => (
            <div
              key={`${src}-${idx}`}
              className="w-[80vw] sm:w-[55vw] md:w-[45vw] lg:w-[32vw] aspect-[16/10] md:aspect-video shrink-0 bg-slate-900 rounded-2xl md:rounded-3xl overflow-hidden border border-slate-800/60 shadow-xl transition-all duration-500 hover:scale-[1.02] hover:border-blue-500/30"
            >
              <img
                src={src}
                alt={`Diapositive ${idx + 1}`}
                referrerPolicy="referrer"
                className="w-full h-full object-cover select-none"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
