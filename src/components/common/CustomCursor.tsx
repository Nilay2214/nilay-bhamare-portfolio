import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState<boolean>(false);
  const [isView, setIsView] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsTouchDevice(hasTouch);
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const viewTarget = target.closest('[data-cursor="view"]');
        setIsView(!!viewTarget);

        const clickable = target.closest('button, a, input, textarea, select, [role="button"], .cursor-pointer');
        setIsPointer(!!clickable);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [prefersReducedMotion, isTouchDevice, isVisible]);

  if (prefersReducedMotion || isTouchDevice || !isVisible) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      {/* Central Precision Dot */}
      {!isView && (
        <div
          className="fixed w-1.5 h-1.5 rounded-full bg-warm-white -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out pointer-events-none"
          style={{ left: `${position.x}px`, top: `${position.y}px` }}
        />
      )}

      {/* Outer Sleek Ring / VIEW badge */}
      {isView ? (
        <div
          className="fixed -translate-x-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-accent-blue text-obsidian font-mono text-[10px] font-bold tracking-widest shadow-xl flex items-center justify-center pointer-events-none transition-transform duration-100 ease-out scale-100"
          style={{ left: `${position.x}px`, top: `${position.y}px` }}
        >
          VIEW
        </div>
      ) : (
        <div
          className={`fixed rounded-full border -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ease-out pointer-events-none ${
            isPointer
              ? 'w-10 h-10 border-accent-blue/80 bg-accent-blue/5 scale-110'
              : 'w-7 h-7 border-warm-stone/40 scale-100 opacity-60'
          }`}
          style={{ left: `${position.x}px`, top: `${position.y}px` }}
        />
      )}
    </div>
  );
};
