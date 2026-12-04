import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HERITAGE_SLIDES = [
  {
    src: '/images/heritage/james-ellen-white.jpg',
    alt: 'James and Ellen G. White (1864 Archival Portrait)',
    era: '1863–1866 Origins',
    caption: 'James & Ellen White — Founders of the Seventh-day Adventist Church (1863) and Battle Creek health work (1866).',
    objectPosition: 'object-top'
  },
  {
    src: '/images/heritage/battle-creek-1878.jpg',
    alt: 'Original Battle Creek Sanitarium Campus (1878–1902)',
    era: '1866 Battle Creek Foundation',
    caption: 'Early Battle Creek Sanitarium campus — teaching nutrition, exercise, sanitation, and preventive healing.',
    objectPosition: 'object-center'
  },
  {
    src: '/images/heritage/john-harvey-kellogg.jpg',
    alt: 'Dr. John Harvey Kellogg (Library of Congress Archival Portrait)',
    era: 'International Recognition',
    caption: 'Dr. John Harvey Kellogg — Under whose medical leadership Battle Creek Sanitarium gained global acclaim.',
    objectPosition: 'object-top'
  },
  {
    src: '/images/heritage/battle-creek-sanitarium.jpg',
    alt: 'The Battle Creek Sanitarium and Hospital (c. 1908)',
    era: 'Global Medical Mission',
    caption: 'Rebuilt Battle Creek Sanitarium & Hospital — inspiring Adventist medical missionary hospitals across India.',
    objectPosition: 'object-center'
  }
];

export default function HeritageSlideshow({ heightClass = 'h-72 sm:h-80' }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERITAGE_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERITAGE_SLIDES.length) % HERITAGE_SLIDES.length);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERITAGE_SLIDES.length);
  };

  return (
    <div
      className={`relative rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 bg-navy-950 group w-full ${heightClass}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides Stack with Smooth Crossfade */}
      {HERITAGE_SLIDES.map((slide, idx) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.src}
            alt={slide.alt}
            className={`w-full h-full object-cover ${slide.objectPosition} transition-transform duration-700 ${
              idx === currentIndex ? 'scale-100' : 'scale-105'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-navy-950/15" />
        </div>
      ))}

      {/* Slide Counter Pill */}
      <div className="absolute top-3.5 right-3.5 z-20 px-2.5 py-1 rounded-full bg-navy-950/75 text-white text-[11px] font-semibold tracking-wide border border-white/15">
        {currentIndex + 1} / {HERITAGE_SLIDES.length}
      </div>

      {/* Previous / Next Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous heritage photograph"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-navy-950/70 hover:bg-navy-900 text-white border border-white/20 flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 shadow-md focus:opacity-100 focus:outline-none"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next heritage photograph"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-navy-950/70 hover:bg-navy-900 text-white border border-white/20 flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 shadow-md focus:opacity-100 focus:outline-none"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Caption & Slide Indicators */}
      <div className="absolute bottom-0 inset-x-0 z-20 p-5 sm:p-6 flex flex-col gap-3">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-sdaAmber-400 font-bold block">
            {HERITAGE_SLIDES[currentIndex].era}
          </span>
          <p className="text-white text-xs sm:text-sm font-medium mt-1 leading-snug">
            {HERITAGE_SLIDES[currentIndex].caption}
          </p>
        </div>

        {/* Slide Indicators */}
        <div className="flex items-center gap-2" role="tablist" aria-label="Heritage slideshow indicators">
          {HERITAGE_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`View heritage slide ${idx + 1}: ${slide.era}`}
              aria-selected={idx === currentIndex}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'w-7 bg-sdaAmber-400'
                  : 'w-2 bg-white/45 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
