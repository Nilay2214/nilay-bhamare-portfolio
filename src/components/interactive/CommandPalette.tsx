import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  BriefcaseBusiness,
  Code2,
  Layers3,
  FileText,
  Download,
  Mail,
  FolderGit2,
  ArrowUpRight,
  Sparkles,
  X,
} from 'lucide-react';
import { Github, Linkedin } from '../common/Icons';
import { personalInfo } from '../../data/portfolioData';
import { AppRoute } from '../../types/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface CommandItem {
  id: string;
  label: string;
  category: string;
  shortcut?: string;
  icon: React.ReactNode;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: AppRoute) => void;
  onOpenResume: () => void;
  onShowToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenResume,
  onShowToast,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState<string>('');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const commands: CommandItem[] = useMemo(() => {
    const scrollOrNavigate = (sectionId: string) => {
      onClose();
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        onNavigate('/explore');
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 350);
      }
    };

    return [
      {
        id: 'recruiter',
        label: 'Open Recruiter Experience',
        category: 'Experiences',
        shortcut: '/recruiter',
        icon: <BriefcaseBusiness className="w-4 h-4 text-stream-red" aria-hidden="true" />,
        action: () => {
          onClose();
          onNavigate('/recruiter');
        },
      },
      {
        id: 'developer',
        label: 'Open Developer Experience',
        category: 'Experiences',
        shortcut: '/developer',
        icon: <Code2 className="w-4 h-4 text-stream-red" aria-hidden="true" />,
        action: () => {
          onClose();
          onNavigate('/developer');
        },
      },
      {
        id: 'explore',
        label: 'Open Explore Everything',
        category: 'Experiences',
        shortcut: '/explore',
        icon: <Layers3 className="w-4 h-4 text-stream-red" aria-hidden="true" />,
        action: () => {
          onClose();
          onNavigate('/explore');
        },
      },
      {
        id: 'view-resume',
        label: 'View Resume',
        category: 'Actions',
        shortcut: 'PDF',
        icon: <FileText className="w-4 h-4 text-stream-red" aria-hidden="true" />,
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'download-resume',
        label: 'Download Resume',
        category: 'Actions',
        shortcut: '.pdf',
        icon: <Download className="w-4 h-4 text-stream-red" aria-hidden="true" />,
        action: () => {
          const link = document.createElement('a');
          link.href = personalInfo.social.resumeUrl;
          link.download = personalInfo.resumeDownloadName;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onClose();
        },
      },
      {
        id: 'projects',
        label: 'Go to Projects',
        category: 'Navigation',
        icon: <FolderGit2 className="w-4 h-4 text-stream-red" aria-hidden="true" />,
        action: () => scrollOrNavigate('projects'),
      },
      {
        id: 'contact',
        label: 'Go to Contact',
        category: 'Navigation',
        icon: <Mail className="w-4 h-4 text-stream-red" aria-hidden="true" />,
        action: () => scrollOrNavigate('contact'),
      },
      {
        id: 'github',
        label: 'Open GitHub',
        category: 'External',
        icon: <Github className="w-4 h-4 text-stream-red" aria-hidden="true" />,
        action: () => {
          window.open(personalInfo.social.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn',
        category: 'External',
        icon: <Linkedin className="w-4 h-4 text-stream-red" aria-hidden="true" />,
        action: () => {
          window.open(personalInfo.social.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [onClose, onNavigate, onOpenResume]);

  const isEasterEggQuery = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q === 'coffee' || q === 'secret' || q === 'whoami';
  }, [query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        (c.shortcut && c.shortcut.toLowerCase().includes(q))
    );
  }, [commands, query]);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (isEasterEggQuery) {
          onShowToast('Built with curiosity, coffee, Java and a lot of debugging.', 'info');
          onClose();
          return;
        }
        const selected = filtered[activeIndex];
        if (selected) selected.action();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, filtered, activeIndex, isEasterEggQuery, onClose, onShowToast]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/75 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Global Command Palette"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: -4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-stream-card border border-stream-border shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-stream-border bg-stream-surface">
              <Search className="w-4 h-4 text-stream-red shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Type a command or search (e.g. Recruiter, Resume, GitHub)..."
                aria-label="Command palette search"
                className="w-full bg-transparent text-sm text-stream-text placeholder:text-stream-dim focus:outline-none font-sans"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 rounded hover:bg-stream-card text-stream-muted hover:text-stream-text cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[340px] overflow-y-auto p-2 space-y-1">
              {isEasterEggQuery && (
                <button
                  type="button"
                  onClick={() => {
                    onShowToast('Built with curiosity, coffee, Java and a lot of debugging.', 'info');
                    onClose();
                  }}
                  className="w-full flex items-center gap-3 px-3.5 py-3 rounded-lg bg-stream-red/15 border border-stream-red/50 text-left cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-stream-red shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-mono text-stream-text font-semibold">
                      Built with curiosity, coffee, Java and a lot of debugging.
                    </p>
                    <p className="text-[11px] text-stream-muted">Press Enter to acknowledge</p>
                  </div>
                </button>
              )}

              {filtered.length === 0 && !isEasterEggQuery && (
                <div className="py-8 text-center text-xs font-mono text-stream-muted">
                  No matching commands. Try &ldquo;Recruiter&rdquo;, &ldquo;Resume&rdquo;, or &ldquo;coffee&rdquo;.
                </div>
              )}

              {filtered.map((cmd, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={cmd.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={cmd.action}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-stream-surface border border-stream-red/50 text-stream-text'
                        : 'border border-transparent text-stream-muted hover:text-stream-text'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-md bg-stream-bg border border-stream-border flex items-center justify-center shrink-0">
                        {cmd.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-stream-text truncate">
                          {cmd.label}
                        </p>
                        <p className="text-[10px] font-mono text-stream-dim uppercase tracking-wider">
                          {cmd.category}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {cmd.shortcut && (
                        <span className="px-2 py-0.5 rounded bg-stream-bg border border-stream-border font-mono text-[10px] text-stream-muted">
                          {cmd.shortcut}
                        </span>
                      )}
                      <ArrowUpRight className="w-3.5 h-3.5 text-stream-dim" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 border-t border-stream-border bg-stream-surface/80 flex items-center justify-between text-[10px] font-mono text-stream-dim">
              <span>&uarr;&darr; Navigate &bull; Enter Select</span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
