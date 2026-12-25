import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface NotFoundProps {
  onReturnHome?: () => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onReturnHome }) => {
  const prefersReducedMotion = useReducedMotion();

  const handleReturn = (e: React.MouseEvent) => {
    if (onReturnHome) {
      e.preventDefault();
      onReturnHome();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <main
      id="main-content"
      className="min-h-screen bg-stream-bg text-stream-text flex flex-col items-center justify-center p-6 sm:p-12 relative overflow-hidden font-sans select-none"
    >
      <div className="max-w-xl w-full text-center space-y-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stream-card border border-stream-border font-mono text-xs text-stream-muted">
          <span className="text-stream-red font-bold">404</span>
          <span className="text-stream-dim">//</span>
          <span className="text-stream-text font-semibold uppercase tracking-wider">Title Not Available</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-stream-text tracking-tight leading-none">
            Page not in
            <span className="block text-stream-muted">this catalog.</span>
          </h1>
          <p className="text-sm sm:text-base text-stream-muted max-w-md mx-auto leading-relaxed">
            The requested path does not exist in Nilay Originals.
          </p>
        </div>

        <div className="pt-4 flex items-center justify-center">
          <a
            href="/"
            onClick={handleReturn}
            className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md font-sans text-xs sm:text-sm font-bold bg-stream-red text-stream-text hover:bg-stream-red-hover transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red cursor-pointer ${
              prefersReducedMotion ? '' : 'hover:-translate-y-0.5'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </a>
        </div>

        <div className="pt-8 border-t border-stream-border flex items-center justify-center gap-2 text-xs font-mono text-stream-dim">
          <Compass className="w-3.5 h-3.5 text-stream-red" />
          <span>Nilay Bhamare &middot; Nilay Originals</span>
        </div>
      </div>
    </main>
  );
};
