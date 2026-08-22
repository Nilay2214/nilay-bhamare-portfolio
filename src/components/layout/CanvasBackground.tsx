import React, { useState, useEffect } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const CanvasBackground: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: -500, y: -500 });
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsTouchDevice(hasTouch);
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isTouchDevice) return;

    let frameId: number;
    const handleMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        setMousePos({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, [prefersReducedMotion, isTouchDevice]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Deep Obsidian Background */}
      <div className="absolute inset-0 bg-obsidian" />

      {/* Atmospheric Soft Lighting Blooms */}
      <div className="ambient-glow-top" />
      <div className="ambient-glow-bottom" />

      {/* Mouse-Reactive Soft Ambient Lighting (Desktop Only) */}
      {!prefersReducedMotion && !isTouchDevice && (
        <div
          className="fixed rounded-full pointer-events-none transition-transform duration-500 ease-out -translate-x-1/2 -translate-y-1/2 opacity-35"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            width: '450px',
            height: '450px',
            background: 'radial-gradient(circle, rgba(110, 140, 255, 0.05) 0%, rgba(214, 168, 95, 0.02) 45%, transparent 70%)',
          }}
        />
      )}

      {/* Ultra-subtle Editorial Grid Structure */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #F3F0E8 1px, transparent 1px),
            linear-gradient(to bottom, #F3F0E8 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Film Grain Texture Layer */}
      <div className="film-grain" />
    </div>
  );
};
