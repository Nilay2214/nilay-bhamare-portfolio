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
    // If user prefers reduced motion or has visited in this session, finish immediately
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const timer1 = setTimeout(() => setStep(1), 300);
    const timer2 = setTimeout(() => setStep(2), 700);
    const timer3 = setTimeout(() => setStep(3), 1100);
    const timer4 = setTimeout(() => setStep(4), 1400);
    const timer5 = setTimeout(() => {
      setIsFading(true);
      setTimeout(onComplete, 400);
    }, 1800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, [prefersReducedMotion, onComplete]);

  if (prefersReducedMotion) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-obsidian-deep flex items-center justify-center p-6 font-mono text-xs transition-opacity duration-500 select-none ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="max-w-md w-full space-y-4 text-warm-stone">
        {/* Terminal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-charcoal-border">
          <span className="text-accent-blue font-semibold tracking-wider">SYSTEM INITIALIZATION // 00</span>
          <span className="text-[10px] text-warm-muted">v2.4.0</span>
        </div>

        {/* Loading Sequence */}
        <div className="space-y-1.5 leading-relaxed">
          <p className="text-warm-white">INITIALIZING PORTFOLIO EXPERIENCE...</p>
          {step >= 1 && (
            <p className="flex justify-between">
              <span>JAVA RUNTIME &amp; CORE OOP</span>
              <span className="text-emerald-400">READY</span>
            </p>
          )}
          {step >= 2 && (
            <p className="flex justify-between">
              <span>ENGINEERING CASE STUDIES</span>
              <span className="text-emerald-400">LOADED</span>
            </p>
          )}
          {step >= 3 && (
            <p className="flex justify-between">
              <span>DATA STRUCTURES &amp; ALGORITHMS</span>
              <span className="text-emerald-400">OPTIMIZED</span>
            </p>
          )}
        </div>

        {/* Progress Bar */}
        <div className="pt-2">
          <div className="w-full bg-charcoal h-1 rounded-full overflow-hidden">
            <div
              className="bg-accent-blue h-full transition-all duration-500 ease-out"
              style={{ width: `${step === 0 ? 15 : step === 1 ? 40 : step === 2 ? 75 : 100}%` }}
            />
          </div>
        </div>

        {/* Status Line */}
        <div className="pt-1 flex items-center justify-between text-[11px]">
          <span className="text-warm-white font-bold">
            {step >= 4 ? 'WELCOME.' : 'LOADING CINEMATIC STORY...'}
          </span>
          <span className="text-accent-amber font-semibold">
            {step === 0 ? '25%' : step === 1 ? '50%' : step === 2 ? '80%' : '100%'}
          </span>
        </div>
      </div>
    </div>
  );
};
