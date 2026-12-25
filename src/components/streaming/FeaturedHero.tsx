import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, FileText, Mail } from 'lucide-react';
import { Github, Linkedin, Leetcode } from '../common/Icons';
import { personalInfo } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { trackEvent } from '../../utils/analytics';

interface FeaturedHeroProps {
  onOpenResume: () => void;
  /** Optional muted background video URL when provided later; falls back to static portrait stage. */
  videoSrc?: string;
}

export const FeaturedHero: React.FC<FeaturedHeroProps> = ({ onOpenResume, videoSrc }) => {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);

  const { scrollY } = useScroll();
  const portraitY = useTransform(scrollY, [0, 600], [0, 42]);

  const handleExplore = (e: React.MouseEvent) => {
    e.preventDefault();
    trackEvent('project_open', { source: 'featured_hero_play' });
    window.dispatchEvent(new CustomEvent('spider:navigate-section', { detail: { href: '#projects' } }));
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-[96vh] flex items-end lg:items-center pt-24 pb-10 lg:pb-16 overflow-hidden bg-stream-bg"
      aria-label="Featured Developer Showcase"
    >
      {/* Optional Muted Background Video Layer (Static Portrait Stage Fallback) */}
      {videoSrc && !videoError && !prefersReducedMotion && (
        <video
          autoPlay
          muted
          loop
          playsInline
          onError={() => setVideoError(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
          aria-hidden="true"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {/* Subtle Animated Featured-Project Backdrop (CampusJobs preview at low atmospheric opacity) */}
      {!prefersReducedMotion && (
        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 0.055, scale: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
          className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <img
            src="/images/campusjobs-home.png"
            alt=""
            className="w-full h-full object-cover object-top grayscale contrast-125"
          />
        </motion.div>
      )}

      {/* Cinematic Atmospheric Backdrop & Studio Spotlight */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 70% at 72% 45%, rgba(229, 9, 20, 0.12) 0%, rgba(245, 245, 241, 0.05) 38%, rgba(8, 8, 8, 0.96) 75%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stream-bg via-stream-bg/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-stream-bg via-transparent to-stream-bg/50" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left / Foreground Staggered Editorial Info (7 cols) */}
        <div className="lg:col-span-7 space-y-5 text-left order-2 lg:order-1">
          {/* NILAY ORIGINALS Series Badge */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="inline-flex items-center gap-2.5"
          >
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-sm bg-stream-red text-stream-text font-display font-extrabold text-[10px]">
              N
            </span>
            <span className="font-mono text-xs tracking-[0.22em] uppercase text-stream-muted font-semibold">
              NILAY ORIGINALS
            </span>
          </motion.div>

          {/* Staggered Identity & Role */}
          <div className="space-y-2">
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold tracking-tight text-stream-text uppercase leading-[0.96] text-[clamp(2.4rem,5.4vw,4.75rem)]"
            >
              {personalInfo.name}
            </motion.h1>
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="font-display font-semibold text-lg sm:text-2xl text-stream-text/90"
            >
              Java Backend Developer &amp; Full-Stack Engineer
            </motion.p>
          </div>

          {/* Metadata Row */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-stream-muted"
          >
            <span className="px-2 py-0.5 rounded bg-stream-card border border-stream-border text-stream-text font-semibold">
              B.E. Information Technology &middot; 2027
            </span>
            <span className="text-stream-red font-bold">&bull;</span>
            <span>Java &middot; Spring Boot &middot; Spring Security &middot; REST APIs &middot; MySQL &middot; React</span>
          </motion.div>

          {/* Positioning Statement */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.34 }}
            className="text-sm sm:text-base lg:text-lg text-stream-muted max-w-xl leading-relaxed"
          >
            Engineering dependable software, from API design to data architecture.
          </motion.p>

          {/* Streaming Primary Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <a
              href="#projects"
              onClick={handleExplore}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-md bg-stream-text hover:bg-stream-text/90 active:scale-[0.98] text-stream-bg font-sans font-bold text-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Explore Portfolio</span>
            </a>

            <button
              type="button"
              onClick={() => {
                trackEvent('resume_click', { location: 'hero' });
                onOpenResume();
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-stream-card/90 hover:bg-stream-card-hover active:scale-[0.98] text-stream-text border border-stream-border hover:border-stream-muted/60 font-sans font-semibold text-sm transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red"
            >
              <FileText className="w-4 h-4 text-stream-red" />
              <span>View Resume</span>
            </button>
          </motion.div>

          {/* Direct Contact & Social Links */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.48 }}
            className="pt-3 flex flex-wrap items-center gap-5 text-xs font-mono text-stream-muted"
          >
            <a
              href={personalInfo.social.email}
              className="inline-flex items-center gap-1.5 text-stream-text hover:text-stream-red transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-stream-red" />
              <span>{personalInfo.email}</span>
            </a>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center gap-1.5 hover:text-stream-text transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-1.5 hover:text-stream-text transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalInfo.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
              className="inline-flex items-center gap-1.5 hover:text-stream-text transition-colors"
            >
              <Leetcode className="w-3.5 h-3.5" />
              <span>LeetCode</span>
            </a>
          </motion.div>
        </div>

        {/* Right / Centerpiece Dominant Transparent Portrait with Subtle Parallax (5 cols) */}
        <div className="lg:col-span-5 relative flex items-end justify-center lg:justify-end order-1 lg:order-2">
          <motion.div
            style={prefersReducedMotion ? undefined : { y: portraitY }}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[500px] flex items-end justify-center"
          >
            {!imgError ? (
              <img
                src={personalInfo.images.hero}
                alt="Nilay Bhamare — Java Backend Developer and Full-Stack Engineer"
                width={1060}
                height={984}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={() => setImgError(true)}
                className="w-full h-auto max-h-[340px] sm:max-h-[420px] lg:max-h-[76vh] object-contain object-bottom select-none"
                style={{
                  filter: 'drop-shadow(0 28px 54px rgba(0, 0, 0, 0.9))',
                }}
              />
            ) : (
              <div className="w-full aspect-[4/5] flex items-center justify-center font-mono text-xs text-stream-muted">
                NILAY BHAMARE
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
