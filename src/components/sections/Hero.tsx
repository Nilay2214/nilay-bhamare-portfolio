import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, ArrowDown } from 'lucide-react';
import { Github, Linkedin, Leetcode } from '../common/Icons';
import { personalInfo } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { trackEvent } from '../../utils/analytics';

export const Hero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState<boolean>(false);

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    trackEvent('project_open', { source: 'hero_cta' });
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100vh] flex flex-col justify-between pt-24 sm:pt-28 pb-0 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 overflow-hidden"
      aria-label="Nilay Bhamare — Software Engineer"
    >
      {/* THREE-ZONE CENTRAL PORTRAIT COMPOSITION */}
      <div className="w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center lg:items-end relative z-20">
        {/* LEFT ZONE: Identity Name, Positioning Statement & Primary CTAs (4 cols) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 lg:self-center lg:pb-12 order-1 space-y-5 text-left"
        >
          <div className="space-y-2.5">
            <span className="font-mono text-xs text-coral tracking-wide block">
              Backend Engineering &middot; Full-Stack Development
            </span>
            <h1 className="font-display font-bold tracking-tight text-ivory leading-[0.98] text-[clamp(2.5rem,4.3vw,3.85rem)]">
              Nilay Bhamare
            </h1>
          </div>

          <p className="font-sans text-base sm:text-lg text-silver leading-relaxed max-w-sm">
            Engineering dependable software, from API design to data architecture.
          </p>

          {/* Desktop Primary CTAs */}
          <div className="hidden lg:flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-ivory hover:bg-ivory/90 text-rich font-sans font-semibold text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.social.resumeUrl}
              download={personalInfo.resumeDownloadName}
              onClick={() => trackEvent('resume_download', { location: 'hero' })}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-transparent hover:bg-graphite text-ivory border border-hairline hover:border-coral/60 font-sans font-medium text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
            >
              <Download className="w-4 h-4 text-coral" />
              <span>Resume</span>
            </a>
          </div>
        </motion.div>

        {/* CENTER ZONE: Dominant Studio-Lit Transparent Portrait (4 cols, expanded presence) */}
        <div className="lg:col-span-4 relative flex items-end justify-center self-end order-2 lg:-mx-12">
          {/* Restrained Central Studio Spotlight */}
          <div
            className="absolute inset-x-[-24%] bottom-0 h-[96%] pointer-events-none -z-10"
            style={{
              background:
                'radial-gradient(ellipse 68% 68% at 50% 46%, rgba(243, 240, 232, 0.14) 0%, rgba(215, 107, 80, 0.06) 44%, transparent 74%)',
            }}
            aria-hidden="true"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[320px] sm:max-w-[390px] lg:max-w-[550px] flex items-end justify-center"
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
                className="w-full h-auto max-h-[380px] sm:max-h-[460px] lg:max-h-[78vh] object-contain object-bottom select-none contrast-[1.04] brightness-[1.02]"
                style={{
                  filter: 'drop-shadow(0 28px 56px rgba(0, 0, 0, 0.88))',
                }}
              />
            ) : (
              <div className="w-full aspect-[4/5] flex items-center justify-center font-mono text-xs text-silver">
                Nilay Bhamare
              </div>
            )}
          </motion.div>
        </div>

        {/* RIGHT ZONE: Specialization, Technical Focus & Education (4 cols) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="lg:col-span-4 lg:self-center lg:pb-12 order-3 space-y-5 text-left lg:text-right"
        >
          <div className="space-y-1">
            <h2 className="font-display font-semibold text-ivory tracking-tight leading-snug text-[clamp(1.35rem,2.1vw,1.85rem)]">
              Java Backend Developer
              <span className="block text-silver font-normal">Full-Stack Engineer</span>
            </h2>
          </div>

          <div className="space-y-1.5">
            <span className="font-mono text-xs text-coral block">
              Technical Focus
            </span>
            <p className="font-sans text-sm text-silver leading-relaxed">
              Java, Spring Boot, Spring Security, REST APIs, MySQL, React
            </p>
          </div>

          <div className="pt-2 border-t border-hairline/70 lg:ml-auto lg:max-w-xs">
            <p className="font-mono text-xs text-silver-dim">
              B.E. Information Technology &middot; 2027
            </p>
          </div>

          {/* Mobile Primary CTAs */}
          <div className="flex lg:hidden flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-ivory text-rich font-sans font-semibold text-sm whitespace-nowrap"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.social.resumeUrl}
              download={personalInfo.resumeDownloadName}
              onClick={() => trackEvent('resume_download', { location: 'hero_mobile' })}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-graphite-surface text-ivory border border-hairline font-sans font-medium text-sm whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-coral" />
              <span>Resume</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* LOWER AREA: Uncrowded Contact, Socials & Scroll Prompt */}
      <div className="w-full border-t border-hairline py-4 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 z-20 bg-rich/90 backdrop-blur-sm text-xs font-mono">
        <a
          href={personalInfo.social.email}
          className="inline-flex items-center gap-2 text-ivory hover:text-coral transition-colors"
        >
          <Mail className="w-3.5 h-3.5 text-coral" />
          <span>{personalInfo.email}</span>
        </a>

        <div className="flex items-center gap-6 text-silver">
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('github_click', { location: 'hero' })}
            aria-label="GitHub Profile"
            className="inline-flex items-center gap-1.5 hover:text-ivory transition-colors"
          >
            <Github className="w-3.5 h-3.5 text-coral" />
            <span>GitHub</span>
          </a>
          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('linkedin_click', { location: 'hero' })}
            aria-label="LinkedIn Profile"
            className="inline-flex items-center gap-1.5 hover:text-ivory transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5 text-coral" />
            <span>LinkedIn</span>
          </a>
          <a
            href={personalInfo.social.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('leetcode_click', { location: 'hero' })}
            aria-label="LeetCode Profile"
            className="inline-flex items-center gap-1.5 hover:text-ivory transition-colors"
          >
            <Leetcode className="w-3.5 h-3.5 text-coral" />
            <span>LeetCode</span>
          </a>
        </div>

        <a
          href="#about"
          onClick={handleScrollToAbout}
          className="hidden md:inline-flex items-center gap-1.5 text-silver-dim hover:text-ivory transition-colors cursor-pointer"
        >
          <span>About</span>
          <ArrowDown className="w-3.5 h-3.5 text-coral" />
        </a>
      </div>
    </section>
  );
};
