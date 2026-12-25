import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { trackEvent } from '../../utils/analytics';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#journey' },
    { name: 'Contact', href: '#contact' },
  ];

  const sectionIds = navItems.map((item) => item.href.substring(1));
  const activeSection = useScrollSpy(sectionIds, 140);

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
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-rich/92 backdrop-blur-md border-b border-hairline py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className="flex items-center gap-2 text-ivory group focus:outline-none focus-visible:ring-2 focus-visible:ring-coral rounded-md px-1 py-0.5 shrink-0"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-coral" aria-hidden="true" />
            <span className="font-mono text-xs tracking-widest uppercase text-silver group-hover:text-ivory transition-colors">
              {personalInfo.name}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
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
                  className={`text-xs font-mono tracking-wider uppercase transition-colors relative py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral rounded ${
                    isActive ? 'text-ivory font-semibold' : 'text-silver hover:text-ivory'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-coral"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                trackEvent('resume_click', { location: 'navbar' });
                onOpenResume();
              }}
              aria-label="Open Resume Viewer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-silver hover:text-ivory bg-graphite-surface hover:bg-graphite border border-hairline hover:border-coral/50 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
            >
              <FileText className="w-3.5 h-3.5 text-coral" />
              <span>Resume</span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden p-2 rounded-lg text-silver hover:text-ivory hover:bg-graphite border border-hairline cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-x-0 top-[57px] bottom-0 bg-rich border-t border-hairline p-6 overflow-y-auto flex flex-col justify-between z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile Menu Links">
            <span className="text-[11px] font-mono text-silver-dim uppercase tracking-widest mb-3">
              Navigation
            </span>
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex items-center justify-between py-3.5 text-lg font-display font-bold text-silver hover:text-ivory border-b border-hairline transition-colors"
              >
                <span>{item.name}</span>
                <ArrowUpRight className="w-4 h-4 text-coral" />
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-hairline flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-ivory text-rich hover:bg-ivory/90 transition-colors cursor-pointer"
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
