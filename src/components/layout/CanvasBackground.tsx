import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  tone: 'red' | 'blue' | 'white';
}

export const CanvasBackground: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const handlePointerMove = (e: MouseEvent) => {
      if (spotlightRef.current && isFinePointer) {
        spotlightRef.current.style.transform = `translate3d(${e.clientX - 260}px, ${e.clientY - 260}px, 0)`;
        spotlightRef.current.style.opacity = '1';
      }
    };

    const handlePointerLeave = () => {
      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = '0';
      }
    };

    if (isFinePointer) {
      window.addEventListener('mousemove', handlePointerMove, { passive: true });
      document.addEventListener('mouseleave', handlePointerLeave);
    }

    const canvas = canvasRef.current;
    if (!canvas || !isDesktop) {
      return () => {
        if (isFinePointer) {
          window.removeEventListener('mousemove', handlePointerMove);
          document.removeEventListener('mouseleave', handlePointerLeave);
        }
      };
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999 };
    const onCanvasMouse = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', onCanvasMouse, { passive: true });

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const COUNT = 32;
    const particles: Particle[] = Array.from({ length: COUNT }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: i % 5 === 0 ? 1.7 : 1.1,
      tone: i % 5 === 0 ? 'red' : i % 3 === 0 ? 'blue' : 'white',
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < COUNT; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const dxm = mouse.x - p.x;
        const dym = mouse.y - p.y;
        const distM = Math.hypot(dxm, dym);
        if (distM < 150 && distM > 1) {
          p.x -= (dxm / distM) * 0.32;
          p.y -= (dym / distM) * 0.32;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle =
          p.tone === 'red'
            ? 'rgba(201, 33, 53, 0.34)'
            : p.tone === 'blue'
            ? 'rgba(50, 137, 211, 0.32)'
            : 'rgba(247, 248, 252, 0.16)';
        ctx.fill();

        for (let j = i + 1; j < COUNT; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = dx * dx + dy * dy;
          if (dist < 19500) {
            const alpha = (1 - dist / 19500) * 0.1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              p.tone === 'red' || q.tone === 'red'
                ? `rgba(201, 33, 53, ${alpha})`
                : `rgba(18, 96, 165, ${alpha * 0.9})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onCanvasMouse);
      window.removeEventListener('resize', onResize);
      if (isFinePointer) {
        window.removeEventListener('mousemove', handlePointerMove);
        document.removeEventListener('mouseleave', handlePointerLeave);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Layered Midnight City Navy Foundation */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(165deg, #080D18 0%, #0D1628 52%, #070B14 100%)',
        }}
      />

      {/* Restrained Suit-Red & Suit-Blue Opposite Ambient Light Fields */}
      <div
        className="absolute -top-44 -right-40 w-[620px] h-[620px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(201, 33, 53, 0.24) 0%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-48 -left-36 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(18, 96, 165, 0.26) 0%, transparent 72%)',
        }}
      />

      {/* Subtle Radial Web-Pattern SVG Accent (Top Right Only) */}
      <svg
        className="absolute -top-24 -right-24 w-[480px] h-[480px] opacity-[0.032] text-stream-text"
        viewBox="0 0 200 200"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="0.35">
          <circle cx="100" cy="100" r="24" />
          <circle cx="100" cy="100" r="48" />
          <circle cx="100" cy="100" r="74" />
          <circle cx="100" cy="100" r="98" />
          <line x1="100" y1="2" x2="100" y2="198" />
          <line x1="2" y1="100" x2="198" y2="100" />
          <line x1="30" y1="30" x2="170" y2="170" />
          <line x1="170" y1="30" x2="30" y2="170" />
        </g>
      </svg>

      {/* Soft Atmospheric Diagonal Light Streak */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          background:
            'linear-gradient(125deg, transparent 36%, rgba(50, 137, 211, 0.28) 50%, rgba(201, 33, 53, 0.14) 55%, transparent 70%)',
        }}
      />

      {/* Interactive Desktop Particle Constellation */}
      {!prefersReducedMotion && (
        <canvas ref={canvasRef} className="hidden md:block absolute inset-0 w-full h-full" />
      )}

      {/* Desktop Interactive Cursor Spotlight */}
      {!prefersReducedMotion && (
        <div
          ref={spotlightRef}
          className="hidden md:block fixed top-0 left-0 w-[520px] h-[520px] rounded-full pointer-events-none opacity-0 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(circle, rgba(201, 33, 53, 0.06) 0%, rgba(50, 137, 211, 0.04) 40%, transparent 70%)',
          }}
        />
      )}

      {/* Cinematic Edge Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, transparent 48%, rgba(5, 8, 16, 0.62) 100%)',
        }}
      />

      {/* Restrained Film Grain Overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'radial-gradient(rgba(241,245,250,0.6) 0.5px, transparent 0.5px)',
          backgroundSize: '3px 3px',
        }}
      />
    </div>
  );
};
