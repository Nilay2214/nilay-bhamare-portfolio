import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Github, Linkedin, Leetcode } from '../common/Icons';
import { personalInfo } from '../../data/portfolioData';
import { useSound } from '../../context/SoundContext';

export const Footer: React.FC = () => {
  const { playClick, playHover } = useSound();

  const scrollToTop = () => {
    playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-charcoal-border bg-obsidian-deep pt-12 pb-10 relative z-10 font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-charcoal-border">
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="font-display text-sm font-bold text-warm-white tracking-widest uppercase">
              {personalInfo.name}
            </span>
            <p className="text-[11px] text-warm-muted mt-1">
              JAVA &bull; SPRING BOOT &bull; SOFTWARE ENGINEERING &bull; 2027 PASS-OUT
            </p>
          </div>

          {/* Social Profiles */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={playHover}
              aria-label="GitHub Profile"
              className="p-2 rounded-lg bg-graphite hover:bg-charcoal text-warm-stone hover:text-warm-white border border-charcoal-border transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={playHover}
              aria-label="LinkedIn Profile"
              className="p-2 rounded-lg bg-graphite hover:bg-charcoal text-warm-stone hover:text-warm-white border border-charcoal-border transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={playHover}
              aria-label="LeetCode Profile"
              className="p-2 rounded-lg bg-graphite hover:bg-charcoal text-warm-stone hover:text-warm-white border border-charcoal-border transition-colors"
            >
              <Leetcode className="w-4 h-4" />
            </a>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            onMouseEnter={playHover}
            aria-label="Scroll to top of page"
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-graphite hover:bg-charcoal text-xs text-warm-stone hover:text-warm-white border border-charcoal-border transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom Tag */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-warm-muted text-center sm:text-left">
          <span>&copy; 2027 {personalInfo.name} &bull; <span className="text-warm-stone font-semibold">NB / 27</span></span>
          <span className="text-accent-rust uppercase tracking-wider">SOFTWARE DEVELOPER &bull; 2027 PASS-OUT</span>
        </div>
      </div>
    </footer>
  );
};
