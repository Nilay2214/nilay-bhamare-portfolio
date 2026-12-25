import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="about"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="py-12 relative z-10"
      aria-label="About Nilay Bhamare"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mb-6">
          <span className="font-mono text-[11px] text-stream-red uppercase tracking-widest font-semibold block mb-1">
            Profile
          </span>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-stream-text tracking-tight">
            About the Engineer
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 p-6 rounded-xl bg-stream-card border border-stream-border space-y-3 text-sm text-stream-muted leading-relaxed">
            {personalInfo.bio.map((para, idx) => (
              <p key={idx} className={idx === 0 ? 'text-stream-text font-medium' : ''}>
                {para}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 p-6 rounded-xl bg-stream-card border border-stream-border space-y-4">
            <h3 className="text-xs font-mono text-stream-red uppercase tracking-wider font-semibold">
              Engineering Principles
            </h3>
            <ul className="space-y-2.5">
              {personalInfo.principles.map((p, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stream-muted">
                  <CheckCircle2 className="w-4 h-4 text-stream-red shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
