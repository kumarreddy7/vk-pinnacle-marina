import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export interface Carousel3DItem {
  id: string;
  image: string;
  title: string;
  category: string;
  project: string;
}

interface Carousel3DProps {
  items: Carousel3DItem[];
  onOpenLightbox: (index: number) => void;
}

export function Carousel3D({ items, onOpenLightbox }: Carousel3DProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  return (
    <div className="relative py-6">
      <div
        style={{ perspective: 1300 }}
        className="relative h-[320px] sm:h-[380px] flex items-center justify-center overflow-hidden"
      >
        {items.map((item, idx) => {
          let offset = idx - activeIndex;
          if (offset > items.length / 2) offset -= items.length;
          if (offset < -items.length / 2) offset += items.length;

          const isCenter = offset === 0;
          const abs = Math.abs(offset);
          const isVisible = abs <= 2;

          return (
            <motion.div
              key={item.id}
              initial={false}
              animate={{
                x: offset * 240,
                z: isCenter ? 80 : -abs * 140,
                rotateY: shouldReduceMotion ? 0 : offset * -24,
                scale: isCenter ? 1 : Math.max(0.72, 1 - abs * 0.14),
                opacity: isVisible ? (isCenter ? 1 : 0.72) : 0,
              }}
              transition={{ type: 'spring', stiffness: 240, damping: 26 }}
              style={{
                transformStyle: 'preserve-3d',
                zIndex: 20 - abs,
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
              onClick={() => (isCenter ? onOpenLightbox(idx) : setActiveIndex(idx))}
              className="absolute w-[280px] sm:w-[440px] h-[240px] sm:h-[310px] rounded-2xl overflow-hidden shadow-2xl border border-white/20 cursor-pointer group bg-[#08231A]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08231A]/95 via-[#08231A]/20 to-transparent" />
              {isCenter && (
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              )}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[11px] uppercase tracking-wider text-[#C69C6D] font-bold">
                  {item.category} • {item.project}
                </span>
                <h3 className="font-display text-base sm:text-lg font-bold mt-0.5">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous 3D slide"
          className="w-10 h-10 rounded-full bg-[#0F3D2E] hover:bg-[#16523E] text-white flex items-center justify-center shadow-md transition-transform active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-7 bg-[#0F3D2E]' : 'w-2 bg-stone-300 hover:bg-stone-400'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next 3D slide"
          className="w-10 h-10 rounded-full bg-[#0F3D2E] hover:bg-[#16523E] text-white flex items-center justify-center shadow-md transition-transform active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
