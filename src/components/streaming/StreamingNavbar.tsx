import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, FileText, ArrowUpRight, Users, Search } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { trackEvent } from '../../utils/analytics';
import { ViewerProfile } from '../../types/profile';

export interface NavItemConfig {
  name: string;
  href: string;
}

const PROFILE_NAV_ITEMS: Record<ViewerProfile, NavItemConfig[]> = {
  recruiter: [
    { name: 'Overview', href: '#overview' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' },
  ],
  developer: [
    { name: 'Engineering', href: '#engineering' },
    { name: 'Architecture', href: '#architecture' },
    { name: 'Projects', href: '#projects' },
    { name: 'GitHub', href: '#github' },
    { name: 'Contact', href: '#contact' },
  ],
  explore: [
    { name: 'Home', href: '#hero' },
    { name: 'Originals', href: '#continue-exploring' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Journey', href: '#journey' },
    { name: 'Contact', href: '#contact' },
  ],
};

interface StreamingNavbarProps {
  onOpenResume: () => void;
  activeProfile: ViewerProfile;
  onOpenProfiles: () => void;
  onOpenCommandPalette?: () => void;
  onNavigateSection?: (href: string) => void;
}

export const StreamingNavbar: React.FC<StreamingNavbarProps> = ({
  onOpenResume,
  activeProfile,
  onOpenProfiles,
  onOpenCommandPalette,
  onNavigateSection,
}) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const navItems = useMemo(() => PROFILE_NAV_ITEMS[activeProfile], [activeProfile]);
  const sectionIds = useMemo(() => navItems.map((item) => item.href.substring(1)), [navItems]);
  const activeSection = useScrollSpy(sectionIds, 150) || sectionIds[0];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection(href);
    } else {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const firstHref = navItems[0]?.href ?? '#hero';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-stream-bg/95 backdrop-blur-md border-b border-stream-border py-3'
          : 'bg-gradient-to-b from-stream-bg/95 via-stream-bg/60 to-transparent py-4'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          {/* NB // NILAY ORIGINALS Brand */}
          <a
            href={firstHref}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(firstHref);
            }}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red rounded-md px-1 py-0.5 shrink-0"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-stream-red text-stream-text font-display font-extrabold text-xs tracking-tighter">
              NB
            </span>
            <span className="font-display font-bold text-sm sm:text-base tracking-wider uppercase text-stream-text">
              Nilay <span className="text-stream-muted font-normal hidden sm:inline">Originals</span>
            </span>
          </a>

          {/* Desktop Streaming Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`text-xs lg:text-sm font-sans transition-colors relative py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red rounded ${
                    isActive
                      ? 'text-stream-text font-semibold'
                      : 'text-stream-muted hover:text-stream-text'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-stream-red rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Profile Switcher, Command Palette, Resume Action & Mobile Toggle */}
          <div className="flex items-center gap-2">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open Command Palette"
                title="Command Palette (Ctrl+K)"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-md text-xs font-mono text-stream-muted hover:text-stream-text bg-stream-card hover:bg-stream-card-hover border border-stream-border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red"
              >
                <Search className="w-3.5 h-3.5 text-stream-red shrink-0" aria-hidden="true" />
                <span className="hidden lg:inline text-[10px] text-stream-dim">Ctrl+K</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenProfiles}
              aria-label="Switch viewer profile"
              title="Switch Profile"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-mono text-stream-muted hover:text-stream-text bg-stream-card hover:bg-stream-card-hover border border-stream-border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red"
            >
              <Users className="w-3.5 h-3.5 text-stream-red shrink-0" aria-hidden="true" />
              <span>Switch Profile</span>
            </button>

            <button
              type="button"
              onClick={() => {
                trackEvent('resume_click', { location: 'navbar' });
                onOpenResume();
              }}
              aria-label="Open Resume Viewer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-sans font-semibold bg-stream-red hover:bg-stream-red-hover text-stream-text transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden p-2 rounded-md text-stream-muted hover:text-stream-text hover:bg-stream-card border border-stream-border cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-x-0 top-[59px] bottom-0 bg-stream-bg border-t border-stream-border p-6 overflow-y-auto flex flex-col justify-between z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile Menu Links">
            <span className="text-[11px] font-mono text-stream-dim uppercase tracking-widest mb-3">
              {activeProfile === 'recruiter'
                ? 'Recruiter Overview'
                : activeProfile === 'developer'
                ? 'Developer Engineering'
                : `Browse ${personalInfo.name}`}
            </span>
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex items-center justify-between py-3.5 text-lg font-display font-bold text-stream-muted hover:text-stream-text border-b border-stream-border transition-colors"
              >
                <span>{item.name}</span>
                <ArrowUpRight className="w-4 h-4 text-stream-red shrink-0" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-stream-border flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenProfiles();
              }}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-md text-xs font-mono uppercase tracking-wider bg-stream-card text-stream-text border border-stream-border cursor-pointer"
            >
              <Users className="w-4 h-4 text-stream-red shrink-0" aria-hidden="true" />
              <span>Switch Profile</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-md text-sm font-sans font-semibold bg-stream-red text-stream-text hover:bg-stream-red-hover transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View &amp; Download Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
