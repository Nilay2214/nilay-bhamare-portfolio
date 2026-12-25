import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BriefcaseBusiness, Code2, Layers3, ArrowRight } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ViewerProfile, VIEWER_PROFILES } from '../../types/profile';

interface CinematicIntroProps {
  isOpen: boolean;
  initialScene?: 'reveal' | 'profiles';
  onSelectProfile: (profile: ViewerProfile) => void;
  onSkip: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  isOpen,
  initialScene = 'reveal',
  onSelectProfile,
  onSkip,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [scene, setScene] = useState<'reveal' | 'profiles'>(initialScene);
  const [activatingProfile, setActivatingProfile] = useState<ViewerProfile | null>(null);

  const handleSkip = useCallback(() => {
    try {
      sessionStorage.setItem('nilay_originals_intro_seen', '1');
    } catch {
      // ignore storage errors
    }
    onSkip();
  }, [onSkip]);

  const handleChoose = useCallback(
    (profile: ViewerProfile) => {
      setActivatingProfile(profile);
      try {
        sessionStorage.setItem('nilay_originals_intro_seen', '1');
        sessionStorage.setItem('nilay_originals_profile', profile);
      } catch {
        // ignore storage errors
      }
      window.setTimeout(() => {
        onSelectProfile(profile);
      }, prefersReducedMotion ? 10 : 280);
    },
    [onSelectProfile, prefersReducedMotion]
  );

  // Scene A -> Scene B auto-transition
  useEffect(() => {
    if (!isOpen) return;

    if (prefersReducedMotion && initialScene === 'reveal') {
      handleSkip();
      return;
    }

    let timer: number | undefined;
    if (scene === 'reveal') {
      timer = window.setTimeout(() => {
        setScene('profiles');
      }, 2200);
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip();
      } else if (scene === 'reveal' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        setScene('profiles');
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, scene, prefersReducedMotion, initialScene, handleSkip]);

  if (!isOpen) return null;

  const profileIcons: Record<ViewerProfile, React.ReactNode> = {
    recruiter: (
      <BriefcaseBusiness
        strokeWidth={1.7}
        className="w-4 h-4 md:w-[18px] md:h-[18px] text-stream-text group-hover:text-stream-red transition-colors"
        aria-hidden="true"
      />
    ),
    developer: (
      <Code2
        strokeWidth={1.7}
        className="w-4 h-4 md:w-[18px] md:h-[18px] text-stream-text group-hover:text-stream-red transition-colors"
        aria-hidden="true"
      />
    ),
    explore: (
      <Layers3
        strokeWidth={1.7}
        className="w-4 h-4 md:w-[18px] md:h-[18px] text-stream-text group-hover:text-stream-red transition-colors"
        aria-hidden="true"
      />
    ),
  };

  const profileGlows: Record<ViewerProfile, string> = {
    recruiter: 'radial-gradient(circle at 50% 28%, rgba(229, 9, 20, 0.16), transparent 68%)',
    developer: 'radial-gradient(circle at 50% 28%, rgba(245, 245, 241, 0.10), transparent 68%)',
    explore: 'radial-gradient(circle at 50% 28%, rgba(229, 9, 20, 0.12), rgba(245, 245, 241, 0.04) 50%, transparent 72%)',
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="fixed inset-0 z-50 bg-[#06070B] text-stream-text overflow-y-auto flex flex-col justify-between"
        role="dialog"
        aria-modal="true"
        aria-label={scene === 'profiles' ? "Who's Exploring Profile Selector" : 'Nilay Originals Opening Experience'}
      >
        {/* Subtle Atmospheric Radial Glow & Moving Light Field */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.08, 1], opacity: [0.9, 1, 0.9] }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 9, repeat: Infinity, ease: 'easeInOut' }
            }
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 60% at 68% 45%, rgba(229, 9, 20, 0.14) 0%, rgba(15, 20, 35, 0.38) 45%, rgba(6, 7, 11, 0.98) 78%)',
            }}
          />
          <div className="absolute top-[18%] left-[14%] w-1 h-1 rounded-full bg-stream-text/25" />
          <div className="absolute top-[34%] left-[42%] w-1.5 h-1.5 rounded-full bg-stream-red/35" />
          <div className="absolute top-[62%] left-[24%] w-1 h-1 rounded-full bg-stream-text/15" />
          <div className="absolute top-[25%] right-[18%] w-1 h-1 rounded-full bg-stream-text/25" />
        </div>

        {/* Top Bar with Skip Intro */}
        <div className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-8 pt-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-stream-red text-stream-text font-display font-extrabold text-xs">
              NB
            </span>
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-stream-muted">
              NILAY ORIGINALS
            </span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="px-3.5 py-1.5 rounded-md border border-stream-border hover:border-stream-red text-xs font-mono uppercase tracking-wider text-stream-muted hover:text-stream-text bg-stream-surface/70 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red"
          >
            {scene === 'profiles' ? 'Continue to Portfolio' : 'Skip Intro'}
          </button>
        </div>

        {/* SCENE A — CINEMATIC IDENTITY REVEAL */}
        {scene === 'reveal' && (
          <div className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-5 text-left">
              <motion.div
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="h-[2px] w-24 bg-stream-red origin-left"
              />

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="font-mono text-xs tracking-[0.26em] uppercase text-stream-red font-semibold"
              >
                NILAY ORIGINALS &bull; PRESENTS
              </motion.p>

              <motion.h2
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-extrabold uppercase tracking-tight text-stream-text leading-[0.94] text-[clamp(2.5rem,5.5vw,4.75rem)]"
              >
                {personalInfo.name}
              </motion.h2>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.55 }}
                className="space-y-1.5"
              >
                <p className="text-lg sm:text-xl font-display font-semibold text-stream-text/90">
                  Software Developer
                </p>
                <p className="font-mono text-xs sm:text-sm text-stream-muted">
                  Java Backend | Spring Boot | Full Stack &bull; B.E. Information Technology | 2027
                </p>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.9 }}
                className="pt-2"
              >
                <button
                  type="button"
                  onClick={() => setScene('profiles')}
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stream-text hover:text-stream-red transition-colors cursor-pointer"
                >
                  <span>Select Profile</span>
                  <ArrowRight className="w-3.5 h-3.5 text-stream-red" />
                </button>
              </motion.div>
            </div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex items-end justify-center lg:justify-end"
            >
              <img
                src={personalInfo.images.hero}
                alt="Nilay Bhamare"
                width={1060}
                height={984}
                className="w-full max-w-[260px] sm:max-w-[340px] lg:max-w-[440px] h-auto max-h-[55vh] lg:max-h-[72vh] object-contain object-bottom select-none"
                style={{ filter: 'drop-shadow(0 28px 54px rgba(0, 0, 0, 0.92))' }}
              />
            </motion.div>
          </div>
        )}

        {/* SCENE B — COMPACT STREAMING-STYLE PROFILE SELECTION */}
        {scene === 'profiles' && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex-1 max-w-4xl w-full mx-auto px-4 sm:px-8 py-8 flex flex-col justify-center"
          >
            <div className="text-center space-y-2 mb-7 sm:mb-10">
              <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-stream-red font-semibold block">
                Select Your Experience
              </span>
              <h1 className="font-display font-bold text-3xl sm:text-5xl text-stream-text tracking-tight uppercase">
                Who&apos;s Exploring?
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5 max-w-[760px] mx-auto w-full">
              {VIEWER_PROFILES.map((profile, idx) => {
                const isActivating = activatingProfile === profile.id;
                return (
                  <motion.button
                    key={profile.id}
                    type="button"
                    onClick={() => handleChoose(profile.id)}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={
                      isActivating && !prefersReducedMotion
                        ? { scale: 1.03, opacity: 0.92, y: 0 }
                        : { scale: 1, opacity: 1, y: 0 }
                    }
                    whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    transition={{
                      duration: 0.25,
                      delay: isActivating ? 0 : idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    aria-label={`${profile.title} — ${profile.label}`}
                    className={`relative h-full text-center px-4 py-5 sm:px-5 sm:py-6 rounded-xl border transition-colors cursor-pointer overflow-hidden flex flex-col items-center justify-center bg-stream-card/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red group ${
                      isActivating
                        ? 'border-stream-red shadow-[0_0_24px_rgba(229,9,20,0.22)]'
                        : 'border-stream-border/85 hover:border-stream-red/80 hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)]'
                    }`}
                  >
                    <div
                      className="absolute inset-0 pointer-events-none opacity-65 group-hover:opacity-100 transition-opacity"
                      style={{ background: profileGlows[profile.id] }}
                      aria-hidden="true"
                    />

                    {/* Equal-sized compact avatar container: 34x34 mobile, 40x40 desktop */}
                    <div className="relative z-10 w-[34px] h-[34px] md:w-[40px] md:h-[40px] rounded-lg bg-stream-surface border border-stream-border group-hover:border-stream-red/60 transition-colors flex items-center justify-center mb-[10px] md:mb-3 shrink-0">
                      {profileIcons[profile.id]}
                    </div>

                    <div className="relative z-10 space-y-1">
                      <h2 className="font-display font-bold text-base sm:text-lg text-stream-text group-hover:text-white leading-tight">
                        {profile.title}
                      </h2>
                      <p className="font-mono text-[11px] text-stream-muted leading-snug">
                        {profile.label}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Bottom Identity Note */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-8 pb-5 flex items-center justify-between text-[11px] font-mono text-stream-dim">
          <span>{personalInfo.name} &bull; Software Developer</span>
          <span className="hidden sm:inline">B.E. Information Technology &bull; 2027</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
