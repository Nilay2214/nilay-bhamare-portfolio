import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Volume2, VolumeX, Menu, X, FileText, Zap, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { useSound } from '../../context/SoundContext';
import { useRecruiter } from '../../context/RecruiterContext';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { MagneticButton } from '../common/MagneticButton';
import { trackEvent } from '../../utils/analytics';

interface NavbarProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal, onOpenResume }) => {
  const { isMuted, toggleSound, playClick, playHover } = useSound();
  const { toggleRecruiterMode } = useRecruiter();
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const navItems = [
    { name: 'Identity', href: '#about' },
    { name: 'Craft', href: '#skills' },
    { name: 'Build', href: '#projects' },
    { name: 'Code', href: '#code' },
    { name: 'Journey', href: '#journey' },
    { name: 'Contact', href: '#contact' },
  ];

  const sectionIds = navItems.map((item) => item.href.substring(1));
  const activeSection = useScrollSpy(sectionIds, 150);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard accessibility for mobile menu (Escape key to close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    playClick();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-obsidian/92 backdrop-blur-md border-b border-charcoal-border py-3.5 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand & 2027 Pass-Out Badge */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className="flex items-center gap-3 text-warm-white group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue rounded-md px-1 py-0.5"
          >
            <span className="font-display font-bold text-sm tracking-wider uppercase group-hover:text-accent-blue transition-colors">
              {personalInfo.name}
            </span>
            <span className="text-[10px] font-mono text-warm-muted border-l border-charcoal-border pl-3 hidden sm:inline">
              2027
            </span>
          </a>

          {/* Desktop Minimal Navigation Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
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
                  onMouseEnter={playHover}
                  className={`text-xs font-mono tracking-wider uppercase transition-colors relative py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue rounded ${
                    isActive
                      ? 'text-accent-blue font-semibold'
                      : 'text-warm-stone hover:text-warm-white'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent-blue rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action Tools & Quiet Utilities */}
          <div className="flex items-center gap-2.5">
            {/* Quiet Recruiter Entry Point (30s Fast Track) */}
            <button
              onClick={() => {
                playClick();
                trackEvent('recruiter_scan_open', { location: 'navbar' });
                toggleRecruiterMode();
              }}
              onMouseEnter={playHover}
              title="Open 30-Second Recruiter Fast-Track Scan"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono text-warm-stone hover:text-warm-white hover:bg-charcoal border border-transparent hover:border-charcoal-border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
            >
              <Zap className="w-3.5 h-3.5 text-accent-blue" />
              <span className="hidden lg:inline text-[11px]">Recruiter View</span>
            </button>

            {/* Terminal CLI */}
            <button
              onClick={() => {
                playClick();
                onOpenTerminal();
              }}
              onMouseEnter={playHover}
              title="Open Developer Terminal (>_)"
              aria-label="Open developer terminal"
              className="p-2 rounded-lg text-warm-stone hover:text-accent-blue hover:bg-charcoal transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
            >
              <Terminal className="w-3.5 h-3.5" />
            </button>

            {/* Sound Toggle */}
            <button
              onClick={() => {
                trackEvent('sound_toggle', { isMuted: !isMuted });
                toggleSound();
              }}
              onMouseEnter={playHover}
              title={isMuted ? 'Enable Web Audio Effects' : 'Mute Audio Effects'}
              aria-label={isMuted ? 'Enable audio effects' : 'Mute audio effects'}
              className="p-2 rounded-lg text-warm-stone hover:text-warm-white hover:bg-charcoal transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-warm-muted" /> : <Volume2 className="w-3.5 h-3.5 text-accent-blue" />}
            </button>

            {/* Resume Primary Action */}
            <MagneticButton
              onClick={() => {
                playClick();
                trackEvent('resume_click', { location: 'navbar' });
                onOpenResume();
              }}
              onMouseEnter={playHover}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold bg-warm-white text-obsidian hover:bg-warm-stone transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </MagneticButton>

            {/* Mobile Hamburger Toggle */}
            <button
              ref={menuButtonRef}
              onClick={() => {
                playClick();
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg text-warm-stone hover:text-warm-white hover:bg-charcoal cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Accessible Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-x-0 top-[60px] bottom-0 bg-obsidian/98 backdrop-blur-2xl border-b border-charcoal-border p-6 shadow-2xl overflow-y-auto flex flex-col justify-between"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Drawer"
        >
          <nav className="flex flex-col gap-2" aria-label="Mobile Menu Links">
            <span className="text-[10px] font-mono text-warm-muted uppercase tracking-widest block mb-2">
              CHAPTERS //
            </span>
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex items-center justify-between py-3 text-lg font-display font-bold text-warm-stone hover:text-warm-white border-b border-charcoal-border/40 transition-colors"
              >
                <span>{item.name}</span>
                <ArrowUpRight className="w-4 h-4 text-warm-muted" />
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-charcoal-border flex flex-col gap-3">
            <button
              onClick={() => {
                playClick();
                setIsMobileMenuOpen(false);
                toggleRecruiterMode();
              }}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-xs font-mono text-warm-white bg-charcoal border border-charcoal-border cursor-pointer"
            >
              <Zap className="w-4 h-4 text-accent-blue" />
              <span>30-Second Recruiter View</span>
            </button>

            <button
              onClick={() => {
                playClick();
                setIsMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-xs font-mono font-bold bg-warm-white text-obsidian cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>View &amp; Download Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
