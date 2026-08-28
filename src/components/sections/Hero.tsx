import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, FileText, Mail, ChevronDown, Zap } from 'lucide-react';
import { Github, Linkedin, Leetcode } from '../common/Icons';
import { personalInfo } from '../../data/portfolioData';
import { useSound } from '../../context/SoundContext';
import { useRecruiter } from '../../context/RecruiterContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../common/MagneticButton';
import { trackEvent } from '../../utils/analytics';

interface HeroProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const { playClick, playHover } = useSound();
  const { openRecruiterMode } = useRecruiter();
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState<boolean>(false);

  // Subtle Parallax on Desktop Scroll
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, 80]);
  const textY = useTransform(scrollY, [0, 700], [0, 35]);

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    playClick();
    trackEvent('project_open', { source: 'hero_cta' });
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    playClick();
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    playClick();
    const el = document.getElementById('about');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[96vh] flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 overflow-hidden"
      aria-label="Hero Title Scene"
    >
      {/* Background Atmosphere Light */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 -right-1/4 w-[500px] h-[500px] bg-accent-blue/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-accent-amber/3 rounded-full blur-[120px]" />
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10 my-auto">
        {/* Left / Foreground: Dominant Typography Sequence (7 cols) */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: textY }}
          className="lg:col-span-7 space-y-6 text-left"
        >
          {/* Top Single Elegant Metadata Line & Quiet Recruiter Scan Trigger */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-warm-stone pb-2 border-b border-charcoal-border/60 max-w-xl"
          >
            <div className="flex items-center gap-2">
              <span className="text-accent-rust font-bold tracking-wider">
                NB / 27
              </span>
              <span className="text-warm-muted">&bull;</span>
              <span className="text-warm-white font-semibold tracking-wider">
                {personalInfo.name}
              </span>
              <span className="text-warm-muted">&bull;</span>
              <span className="text-accent-rust font-semibold tracking-wider">
                2027 PASS-OUT
              </span>
            </div>

            {/* Quick Recruiter Access */}
            <button
              onClick={() => {
                playClick();
                trackEvent('recruiter_scan_open', { location: 'hero' });
                openRecruiterMode();
              }}
              onMouseEnter={playHover}
              title="30-Second Recruiter Fast-Track Scan"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono text-warm-stone hover:text-accent-rust bg-graphite/80 border border-charcoal-border hover:border-accent-rust/40 transition-colors cursor-pointer"
            >
              <Zap className="w-3 h-3 text-accent-rust" />
              <span>Recruiter Scan</span>
            </button>
          </motion.div>

          {/* Unmistakable Two-Line Main Headline: SOFTWARE DEVELOPER. */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-tighter text-warm-white uppercase leading-[0.88] space-y-0.5">
            <span className="block overflow-hidden">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                SOFTWARE
              </motion.span>
            </span>

            <span className="block overflow-hidden">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="block text-warm-stone"
              >
                DEVELOPER.
              </motion.span>
            </span>
          </h1>

          {/* Secondary Technical Specialization */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.48 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm sm:text-base md:text-lg font-mono font-bold tracking-wider text-accent-rust uppercase"
          >
            <span>JAVA</span>
            <span className="text-warm-muted">&bull;</span>
            <span>SPRING BOOT</span>
            <span className="text-warm-muted">&bull;</span>
            <span>FULL STACK</span>
          </motion.div>

          {/* Mature Tagline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.6 }}
            className="text-sm sm:text-base font-mono font-semibold tracking-wide text-warm-white uppercase space-y-0.5"
          >
            <div>BUILDING SOFTWARE.</div>
            <div className="text-warm-stone">SOLVING REAL PROBLEMS.</div>
          </motion.div>

          {/* Concise Narrative Descriptor */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.72 }}
            className="text-warm-stone text-xs sm:text-sm md:text-base max-w-xl leading-relaxed font-sans"
          >
            I'm a final-year Information Technology student building backend services in Java and Spring Boot, relational database schemas in MySQL, and full-stack web apps in React.
          </motion.p>

          {/* Editorial Action Hierarchy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.84 }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            <MagneticButton
              onClick={handleScrollToProjects}
              onMouseEnter={playHover}
              className="flex items-center gap-2 px-6 py-3.5 rounded-lg bg-warm-white hover:bg-warm-stone text-obsidian font-mono font-bold text-xs uppercase tracking-wider focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-rust cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => {
                playClick();
                trackEvent('resume_click', { location: 'hero' });
                onOpenResume();
              }}
              onMouseEnter={playHover}
              className="flex items-center gap-2 px-5 py-3.5 rounded-lg bg-charcoal hover:bg-charcoal-hover text-warm-white border border-charcoal-border font-mono text-xs uppercase tracking-wider focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-rust cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-accent-rust" />
              <span>View Resume</span>
            </MagneticButton>

            <MagneticButton
              onClick={handleScrollToContact}
              onMouseEnter={playHover}
              className="flex items-center gap-1.5 px-4 py-3.5 text-warm-stone hover:text-warm-white font-mono text-xs uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-rust cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact</span>
            </MagneticButton>
          </motion.div>

          {/* Social Profiles Line */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.95 }}
            className="flex items-center gap-4 pt-2 text-warm-stone border-t border-charcoal-border/60 max-w-md"
          >
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('github_click', { location: 'hero' })}
              onMouseEnter={playHover}
              aria-label="GitHub Profile"
              className="flex items-center gap-1.5 text-xs font-mono hover:text-warm-white transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <span className="text-warm-muted">&bull;</span>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('linkedin_click', { location: 'hero' })}
              onMouseEnter={playHover}
              aria-label="LinkedIn Profile"
              className="flex items-center gap-1.5 text-xs font-mono hover:text-warm-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <span className="text-warm-muted">&bull;</span>
            <a
              href={personalInfo.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('leetcode_click', { location: 'hero' })}
              onMouseEnter={playHover}
              aria-label="LeetCode Profile"
              className="flex items-center gap-1.5 text-xs font-mono hover:text-warm-white transition-colors"
            >
              <Leetcode className="w-4 h-4 text-accent-amber" />
              <span>LeetCode</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right / Background: Balanced nilay_hero.png Portrait (5 cols) */}
        <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
          <motion.div
            style={prefersReducedMotion ? undefined : { y: imageY }}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.35, ease: 'easeOut' }}
            className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl group"
          >
            {/* Atmospheric gradient blending masks into Obsidian darkness */}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent z-10 opacity-85 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/75 via-transparent to-transparent z-10 hidden lg:block pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-obsidian/30 via-transparent to-transparent z-10 pointer-events-none" />

            {/* Nilay's Real Portrait (nilay_hero.png) */}
            {!imgError ? (
              <picture>
                <source srcSet="/images/nilay_hero.webp" type="image/webp" />
                <source srcSet="/images/nilay_hero.png" type="image/png" />
                <img
                  src="/images/nilay_hero.webp"
                  alt="Nilay Bhamare — Software Developer"
                  width={400}
                  height={500}
                  loading="eager"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </picture>
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-graphite to-obsidian border border-charcoal-border flex items-center justify-center font-mono text-xs text-warm-stone">
                NILAY BHAMARE &bull; 2027
              </div>
            )}

            {/* Subtle Editorial Caption Overlay */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-[11px] font-mono text-warm-stone/90 bg-obsidian/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-charcoal-border/80">
              <span className="text-warm-white font-semibold">NILAY BHAMARE</span>
              <span className="text-accent-rust font-semibold">2027 PASS-OUT</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Micro-Prompt Continuation Line */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="w-full pt-6 flex items-center justify-between text-xs font-mono text-warm-muted z-10"
      >
        <a
          href="#about"
          onClick={handleScrollToAbout}
          onMouseEnter={playHover}
          className="flex items-center gap-1.5 hover:text-warm-white transition-colors cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-rust rounded px-1"
        >
          <span>SCROLL TO EXPLORE</span>
          <ChevronDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
        </a>
        <span className="text-[11px] text-warm-muted hidden sm:inline">
          01 — identity next
        </span>
      </motion.div>
    </section>
  );
};
