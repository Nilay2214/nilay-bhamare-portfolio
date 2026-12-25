import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Github, Linkedin, Leetcode } from '../common/Icons';
import { personalInfo } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-stream-border bg-stream-bg pt-10 pb-8 relative z-10 font-mono">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-stream-border">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="font-display text-sm font-bold text-stream-text tracking-wider uppercase">
              {personalInfo.name} &bull; <span className="text-stream-red">Nilay Originals</span>
            </span>
            <p className="text-[11px] text-stream-muted mt-1">
              Java Backend Developer &middot; Spring Boot &middot; Full-Stack Engineer
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-md bg-stream-card hover:bg-stream-card-hover text-stream-muted hover:text-stream-text border border-stream-border transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-md bg-stream-card hover:bg-stream-card-hover text-stream-muted hover:text-stream-text border border-stream-border transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
              className="p-2 rounded-md bg-stream-card hover:bg-stream-card-hover text-stream-muted hover:text-stream-text border border-stream-border transition-colors"
            >
              <Leetcode className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            className="flex items-center gap-2 px-3.5 py-2 rounded-md bg-stream-card hover:bg-stream-card-hover text-xs text-stream-muted hover:text-stream-text border border-stream-border transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stream-dim text-center sm:text-left">
          <span>&copy; {new Date().getFullYear()} {personalInfo.name}</span>
          <span className="text-stream-red">B.E. Information Technology &middot; 2027</span>
        </div>
      </div>
    </footer>
  );
};
