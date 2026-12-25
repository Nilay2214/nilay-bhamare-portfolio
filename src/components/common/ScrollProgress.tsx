import React, { useState, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ViewerProfile } from '../../types/profile';

interface ScrollProgressProps {
  profile?: ViewerProfile;
}

export const ScrollProgress: React.FC<ScrollProgressProps> = ({ profile = 'explore' }) => {
  const prefersReducedMotion = useReducedMotion();
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  const barGradient =
    profile === 'developer'
      ? 'linear-gradient(90deg, #1260A5 0%, #3289D3 100%)'
      : profile === 'recruiter'
      ? 'linear-gradient(90deg, #C92135 0%, #F04452 100%)'
      : 'linear-gradient(90deg, #C92135 0%, #3289D3 100%)';

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="h-full transition-all duration-75 ease-out"
        style={{
          width: `${scrollProgress}%`,
          background: barGradient,
          boxShadow: '0 0 8px rgba(229, 9, 20, 0.45)',
        }}
      />
    </div>
  );
};
