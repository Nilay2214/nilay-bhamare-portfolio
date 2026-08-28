import React, { useState, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface OpeningSceneProps {
  onComplete: () => void;
}

export const OpeningScene: React.FC<OpeningSceneProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState<number>(0);
  const [isFading, setIsFading] = useState<boolean>(false);

  useEffect(() => {
    // If user prefers reduced motion, finish immediately
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const t1 = setTimeout(() => setStep(1), 150);
    const t2 = setTimeout(() => setStep(2), 450);
    const t3 = setTimeout(() => {
      setIsFading(true);
      setTimeout(onComplete, 350);
    }, 850);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [prefersReducedMotion, onComplete]);

  if (prefersReducedMotion) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-obsidian-deep flex flex-col items-center justify-center p-6 transition-opacity duration-400 select-none ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="max-w-xl w-full text-center space-y-4">
        {/* Subtle Candidate & Year Identifier */}
        <div
          className={`transition-all duration-300 transform ${
            step >= 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <span className="font-mono text-xs text-warm-stone tracking-widest uppercase">
            NILAY BHAMARE &bull; 2027 PASS-OUT
          </span>
        </div>

        {/* Monumental Title Reveal */}
        <div
          className={`transition-all duration-500 transform ${
            step >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-warm-white tracking-tight uppercase">
            SOFTWARE DEVELOPER.
          </h1>
        </div>

        {/* Mantra Tagline */}
        <div
          className={`transition-all duration-500 transform ${
            step >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <p className="font-mono text-xs text-accent-rust tracking-wider uppercase">
            BUILDING SOFTWARE. SOLVING REAL PROBLEMS.
          </p>
        </div>
      </div>
    </div>
  );
};

