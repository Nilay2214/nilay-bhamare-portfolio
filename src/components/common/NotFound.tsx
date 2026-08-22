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
      className="min-h-screen bg-obsidian text-warm-white flex flex-col items-center justify-center p-6 sm:p-12 relative overflow-hidden font-sans select-none selection:bg-accent-blue/30 selection:text-warm-white"
    >
      {/* Ambient Lighting Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 translate-y-1/2 w-96 h-96 bg-accent-amber/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-xl w-full text-center space-y-8 relative z-10">
        {/* Chapter Indicator */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-graphite border border-charcoal-border font-mono text-xs text-warm-stone">
          <span className="text-accent-amber font-bold">404</span>
          <span className="text-warm-muted">//</span>
          <span className="text-accent-blue font-semibold uppercase tracking-wider">ROUTE NOT FOUND</span>
        </div>

        {/* Cinematic Headline */}
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold text-warm-white tracking-tight uppercase leading-none">
            THIS PAGE ISN'T PART
            <span className="block text-warm-stone">OF THE BUILD.</span>
          </h1>
          <p className="text-sm sm:text-base font-mono text-warm-muted max-w-md mx-auto leading-relaxed">
            The requested path does not exist in Nilay Bhamare's software developer portfolio.
          </p>
        </div>

        {/* Minimal Stepped Direction Indicator */}
        <div className="py-2 flex flex-col items-center gap-1.5 font-mono text-xs text-warm-muted">
          <span className="text-warm-stone">404</span>
          <span className="text-accent-blue">↓</span>
          <span className="text-warm-stone">ROUTE NOT FOUND</span>
          <span className="text-accent-blue">↓</span>
          <span className="text-accent-amber">RETURN TO THE STORY</span>
        </div>

        {/* Primary Action Button */}
        <div className="pt-4 flex items-center justify-center gap-4">
          <a
            href="/"
            onClick={handleReturn}
            className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-warm-white text-obsidian hover:bg-warm-stone transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue cursor-pointer shadow-lg ${
              prefersReducedMotion ? '' : 'hover:-translate-y-0.5'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>RETURN TO THE STORY &rarr;</span>
          </a>
        </div>

        {/* Subtitle / Footer Reference */}
        <div className="pt-8 border-t border-charcoal-border flex items-center justify-center gap-2 text-xs font-mono text-warm-muted">
          <Compass className="w-3.5 h-3.5 text-accent-blue" />
          <span>NILAY BHAMARE &bull; SOFTWARE DEVELOPER &bull; 2027 PASS-OUT</span>
        </div>
      </div>
    </main>
  );
};
