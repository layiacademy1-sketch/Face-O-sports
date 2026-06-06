import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Play, Award, Zap } from "lucide-react";
import { CAROUSEL_IMAGES } from "../data";

interface HeroCarouselProps {
  onDiscoverClick: () => void;
}

export default function HeroCarousel({ onDiscoverClick }: HeroCarouselProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const autoPlayRef = useRef<(() => void) | null>(null);

  const nextSlide = () => {
    setCurrentIdx((prevIdx) => (prevIdx + 1) % CAROUSEL_IMAGES.length);
  };

  const prevSlide = () => {
    setCurrentIdx(
      (prevIdx) => (prevIdx - 1 + CAROUSEL_IMAGES.length) % CAROUSEL_IMAGES.length
    );
  };

  // Keep ref up to date to prevent enclosure stale state
  useEffect(() => {
    autoPlayRef.current = nextSlide;
  });

  // Automatically cycle slides every 4.5s
  useEffect(() => {
    const play = () => {
      if (autoPlayRef.current) {
        autoPlayRef.current();
      }
    };
    const interval = setInterval(play, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="accueil"
      className="relative h-[85vh] sm:h-[90vh] md:h-screen w-full bg-[#030712] overflow-hidden"
    >
      
      {/* Background Slideshow Track */}
      <div className="absolute inset-0 w-full h-full flex transition-all duration-1000 ease-out">
        {CAROUSEL_IMAGES.map((slide, index) => {
          // Calculate sliding positions
          const isSelected = index === currentIdx;
          const isPrev = (currentIdx - 1 + CAROUSEL_IMAGES.length) % CAROUSEL_IMAGES.length === index;
          
          return (
            <div
              key={index}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                isSelected 
                  ? "opacity-100 z-10 scale-100" 
                  : "opacity-0 z-0 scale-105"
              }`}
            >
              {/* Image with contrast enhancement for legible text */}
              <img
                src={slide.url}
                alt={slide.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transform transition-transform duration-[4500ms] ease-out scale-100"
              />
              {/* Premium dark gradient backdrops */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-black/40 to-black/70" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 via-transparent to-black/20" />
            </div>
          );
        })}
      </div>



      {/* Primary Hero Typography & Text Content */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full w-full text-center px-4 self-center justify-self-center pointer-events-none">
        
        {/* Decorative Badge */}
        <div className="mb-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0038A8]/20 border border-[#0038A8]/40 backdrop-blur-md text-blue-100 text-[10px] md:text-xs font-bold font-mono tracking-widest uppercase animate-fade-in pointer-events-auto">
          <Zap size={12} className="fill-blue-400 text-blue-400" />
          MÉDIA SPORTIF DU HAVRE & SES ALENTOURS
        </div>

        {/* Brand Name Title */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black text-white tracking-tighter leading-none select-none drop-shadow-lg">
          FACE O’ <span className="text-[#0038A8] relative inline-block">SPORTS</span>
        </h1>

        {/* Slogan */}
        <p className="mt-4 text-lg md:text-2xl font-light text-gray-250 tracking-wide font-sans max-w-2xl drop-shadow-md">
          Là où la passion <span className="font-semibold text-white border-b-2 border-[#0038A8] pb-0.5">s’exprime</span>
        </p>

        {/* Interactive CTA button inside hero */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center pointer-events-auto">
          <button
            onClick={onDiscoverClick}
            className="px-8 py-4 rounded-full bg-[#0038A8] hover:bg-black active:bg-slate-900 text-white font-bold text-xs uppercase tracking-widest shadow-xl shadow-blue-900/10 hover:shadow-black/20 transition-all transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
          >
            <Play size={14} className="fill-white" />
            Découvrir les interviews
          </button>
        </div>
      </div>

      {/* Navigation Changers */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 md:p-3 rounded-full bg-black/40 hover:bg-[#0038A8]/80 text-white border border-white/10 hover:border-blue-500/30 backdrop-blur-sm transition-all cursor-pointer focus:outline-none"
        aria-label="Diapositive précédente"
      >
        <ChevronLeft size={20} className="md:size-24" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 md:p-3 rounded-full bg-black/40 hover:bg-[#0038A8]/80 text-white border border-white/10 hover:border-blue-500/30 backdrop-blur-sm transition-all cursor-pointer focus:outline-none"
        aria-label="Diapositive suivante"
      >
        <ChevronRight size={20} className="md:size-24" />
      </button>

      {/* Pagination dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2.5">
        {CAROUSEL_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIdx(i)}
            className={`h-2 rounded-full cursor-pointer transition-all ${
              i === currentIdx ? "bg-[#0038A8] w-8" : "bg-white/40 hover:bg-white/60 w-2"
            }`}
            aria-label={`Aller à la diapositive ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
