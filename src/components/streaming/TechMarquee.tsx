import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const MARQUEE_TECHS = [
  'Java',
  'Spring Boot',
  'React',
  'TypeScript',
  'MySQL',
  'Hibernate',
  'Git',
  'Docker',
  'Tailwind CSS',
];

export const TechMarquee: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState<boolean>(false);

  if (prefersReducedMotion) {
    return (
      <section className="py-6 border-y border-stream-border bg-stream-surface/40" aria-label="Core Technologies">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap justify-center gap-3">
          {MARQUEE_TECHS.map((tech) => (
            <span
              key={tech}
              className="px-4 py-1.5 rounded-full bg-stream-card border border-stream-border font-mono text-xs text-stream-text"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    );
  }

  const doubled = [...MARQUEE_TECHS, ...MARQUEE_TECHS];

  return (
    <section
      className="py-5 border-y border-stream-border bg-stream-surface/35 overflow-hidden select-none"
      aria-label="Core Technologies Marquee"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative flex overflow-hidden">
        <motion.div
          className="flex gap-4 shrink-0 pr-4"
          animate={isPaused ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          {doubled.map((tech, idx) => (
            <div
              key={`${tech}-${idx}`}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-stream-card/90 border border-stream-border hover:border-stream-red/60 transition-colors shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-stream-red" aria-hidden="true" />
              <span className="font-mono text-xs text-stream-text whitespace-nowrap">{tech}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
