import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ContentShelfProps {
  id?: string;
  rowLabel: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const ContentShelf: React.FC<ContentShelfProps> = ({
  id,
  rowLabel,
  title,
  subtitle,
  children,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const scrollShelf = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <motion.section
      id={id}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="py-10 sm:py-12 relative z-10"
      aria-label={title}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Animated Shelf Header */}
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <span className="font-mono text-[11px] text-stream-red uppercase tracking-widest font-semibold block mb-1">
              {rowLabel}
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-stream-text tracking-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs sm:text-sm text-stream-muted mt-1 max-w-2xl">
                {subtitle}
              </p>
            )}
          </div>

          {/* Left/Right Shelf Controls */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollShelf('left')}
              aria-label={`Scroll ${title} left`}
              className="p-2 rounded-full bg-stream-card hover:bg-stream-card-hover active:scale-95 text-stream-muted hover:text-stream-text border border-stream-border hover:border-stream-red/60 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollShelf('right')}
              aria-label={`Scroll ${title} right`}
              className="p-2 rounded-full bg-stream-card hover:bg-stream-card-hover active:scale-95 text-stream-muted hover:text-stream-text border border-stream-border hover:border-stream-red/60 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Track */}
        <div
          ref={trackRef}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              scrollShelf('right');
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              scrollShelf('left');
            }
          }}
          className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red rounded-xl"
        >
          {children}
        </div>
      </div>
    </motion.section>
  );
};
