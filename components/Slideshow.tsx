import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SLIDES } from '../constants';

const Slideshow: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Touch state for swipe
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50;

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Auto-play logic
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  const handleManualChange = (direction: 'next' | 'prev') => {
    setIsAutoPlaying(false);
    if (direction === 'next') nextSlide();
    else prevSlide();
    // Resume after 10 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  // Swipe handlers
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
    setIsAutoPlaying(false); // Pause on touch
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }

    // Resume auto-play after interaction
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 pb-20">
      <div
        className="relative aspect-[4/3] md:aspect-[16/9] w-full group perspective-1000"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >

        {/* Main Image Container */}
        <div className="relative w-full h-full overflow-hidden rounded-2xl glass-panel shadow-2xl shadow-emerald-900/50 ring-1 ring-white/10 bg-slate-900">

          {/* Images */}
          {SLIDES.map((slide, index) => {
            // Determine state of slide
            let stateClass = "opacity-0 scale-95 translate-x-full z-0"; // Default hidden
            if (index === activeIndex) {
              stateClass = "opacity-100 scale-100 translate-x-0 z-20";
            } else if (index === (activeIndex - 1 + SLIDES.length) % SLIDES.length) {
              stateClass = "opacity-0 -translate-x-full scale-95 z-0"; // Previous
            }

            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${stateClass}`}
              >
                {/* Layer 1: Blurred Background (Fills container) */}
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={slide.url}
                    alt=""
                    className="w-full h-full object-cover blur-xl scale-110 opacity-50 brightness-50"
                  />
                </div>

                {/* Layer 2: Main Image (Contained within) */}
                <div className="absolute inset-0 flex items-center justify-center p-2">
                  <img
                    src={slide.url}
                    alt={slide.title}
                    className="w-full h-full object-contain drop-shadow-2xl"
                  />
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 transform transition-transform duration-700 delay-100 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent">
                  <div className="inline-block px-3 py-1 mb-2 text-xs font-bold text-slate-950 bg-emerald-400 rounded-full shadow-lg shadow-emerald-500/20">
                    Nông Nghiệp Số #{slide.id}
                  </div>
                  <h3 className="text-xl md:text-3xl font-bold text-white mb-1 drop-shadow-md">
                    {slide.title}
                  </h3>
                  <p className="text-emerald-100/90 text-xs md:text-base max-w-2xl line-clamp-2 md:line-clamp-none">
                    {slide.description}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Controls */}
          <button
            onClick={() => handleManualChange('prev')}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-950/40 text-white hover:bg-emerald-500 hover:text-white transition-all backdrop-blur-sm border border-white/10 z-30 group-hover:opacity-100 opacity-0 md:opacity-100"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => handleManualChange('next')}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-950/40 text-white hover:bg-emerald-500 hover:text-white transition-all backdrop-blur-sm border border-white/10 z-30 group-hover:opacity-100 opacity-0 md:opacity-100"
            aria-label="Next Slide"
          >
            <ChevronRight size={24} />
          </button>

          {/* Progress Bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-white/10 z-30">
            {isAutoPlaying && (
              <div className="h-full bg-emerald-500 animate-[progress_5s_linear_infinite]"
                key={activeIndex} // Reset animation on slide change
              />
            )}
          </div>
        </div>

        {/* Thumbnails / Indicators */}
        <div className="flex justify-center mt-6 gap-2 flex-wrap px-4">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsAutoPlaying(false);
                setActiveIndex(idx);
                setTimeout(() => setIsAutoPlaying(true), 10000); // Resume
              }}
              className={`h-1.5 rounded-full transition-all duration-300 mb-2 ${idx === activeIndex ? "w-8 bg-emerald-400" : "w-1.5 bg-slate-700 hover:bg-emerald-800"
                }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>

      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </div>
  );
};

export default Slideshow;