import React, { useEffect } from 'react';
import { X, ExternalLink, Cpu, CheckCircle2, AlertTriangle, Layers, Code, Lightbulb, ShieldCheck, ArrowLeft } from 'lucide-react';
import { Github } from '../common/Icons';
import { ProjectCaseStudy } from '../../types/portfolio';
import { useSound } from '../../context/SoundContext';

interface ProjectDetailModalProps {
  project: ProjectCaseStudy | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, isOpen, onClose }) => {
  const { playClick, playHover } = useSound();

  // Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-graphite border border-charcoal-border rounded-2xl shadow-2xl flex flex-col overflow-hidden my-auto">
        {/* Header Bar */}
        <div className="bg-obsidian px-6 py-4 border-b border-charcoal-border flex items-center justify-between font-mono">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded bg-charcoal border border-charcoal-border text-accent-rust text-xs font-bold">
              0{project.projectNumber} — {project.title}
            </span>
            <span className="text-xs text-warm-muted hidden sm:inline">
              {project.category} &bull; {project.timeline}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-warm-white hover:bg-warm-stone text-xs font-bold text-obsidian transition-colors cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Live Demo</span>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-charcoal hover:bg-charcoal-hover text-xs font-semibold text-warm-white border border-charcoal-border transition-colors cursor-pointer"
              >
                <Github className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Source Code</span>
              </a>
            )}

            <button
              onClick={() => {
                playClick();
                onClose();
              }}
              aria-label="Close case study"
              className="p-1.5 rounded-lg text-warm-muted hover:text-warm-white hover:bg-charcoal transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-graphite text-warm-stone space-y-8 font-sans">
          {/* Main Title & Tagline */}
          <div className="space-y-3">
            <h2 id="case-study-modal-title" className="text-2xl sm:text-3xl font-display font-extrabold text-warm-white tracking-tight uppercase">
              {project.title}
            </h2>
            <p className="text-warm-stone text-sm sm:text-base leading-relaxed font-sans">
              {project.tagline}
            </p>
            
            {/* Tech Stack Chips at Top for Instant Evaluation */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.technologies.map((tech, i) => (
                <span key={i} className="px-2.5 py-1 rounded text-xs font-mono bg-charcoal text-warm-stone border border-charcoal-border">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* 1. Problem & Approach */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-obsidian border border-charcoal-border space-y-2">
              <div className="flex items-center gap-2 text-warm-white font-mono font-bold text-xs uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 text-warm-stone" />
                The Problem Solved
              </div>
              <p className="text-xs sm:text-sm text-warm-stone leading-relaxed font-sans">
                {project.problem}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-obsidian border border-charcoal-border space-y-2">
              <div className="flex items-center gap-2 text-accent-rust font-mono font-bold text-xs uppercase tracking-wider">
                <Cpu className="w-4 h-4" />
                Architectural Approach
              </div>
              <p className="text-xs sm:text-sm text-warm-stone leading-relaxed font-sans">
                {project.approach}
              </p>
            </div>
          </div>

          {/* 2. System Architecture & Flow */}
          <div className="p-5 rounded-xl bg-obsidian border border-charcoal-border space-y-4">
            <div className="flex items-center gap-2 text-accent-rust font-mono font-bold text-xs uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              System Architecture &amp; Execution Flow
            </div>
            <p className="text-xs sm:text-sm text-warm-stone leading-relaxed font-sans">
              {project.architectureDescription}
            </p>

            {project.architectureFlow && (
              <div className="mt-4 pt-4 border-t border-charcoal-border space-y-2 font-mono text-xs">
                <span className="text-[10px] text-warm-muted uppercase tracking-wider block">Sequence Flow:</span>
                {project.architectureFlow.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-warm-stone">
                    <span className="text-accent-rust font-bold">0{idx + 1}.</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. Engineering Challenge & Why This Approach */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.engineeringChallenge && (
              <div className="p-5 rounded-xl bg-obsidian border border-charcoal-border space-y-2">
                <div className="flex items-center gap-2 text-warm-white font-mono font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-warm-stone" />
                  Engineering Challenge
                </div>
                <p className="text-xs sm:text-sm text-warm-stone leading-relaxed font-sans">
                  {project.engineeringChallenge}
                </p>
              </div>
            )}

            {project.whyApproach && (
              <div className={`p-5 rounded-xl bg-obsidian border border-charcoal-border space-y-2 ${!project.engineeringChallenge ? 'md:col-span-2' : ''}`}>
                <div className="flex items-center gap-2 text-accent-rust font-mono font-bold text-xs uppercase tracking-wider">
                  <Lightbulb className="w-4 h-4" />
                  Why This Approach?
                </div>
                <p className="text-xs sm:text-sm text-warm-stone leading-relaxed font-sans">
                  {project.whyApproach}
                </p>
              </div>
            )}
          </div>

          {/* 4. Key Challenges & Technical Fixes */}
          {project.keyChallenges.length > 0 && (
            <div>
              <h3 className="text-xs font-mono text-warm-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-accent-rust" />
                <span>Technical Hurdles &amp; Solutions</span>
              </h3>
              <div className="space-y-3">
                {project.keyChallenges.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-obsidian border border-charcoal-border space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-charcoal border border-charcoal-border text-warm-white font-bold uppercase shrink-0">
                        Challenge
                      </span>
                      <p className="text-xs text-warm-white font-medium">{item.challenge}</p>
                    </div>
                    <div className="flex items-start gap-2 pl-2 border-l border-accent-rust/40">
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-charcoal border border-accent-rust/30 text-accent-rust font-bold uppercase shrink-0">
                        Solution
                      </span>
                      <p className="text-xs text-warm-stone leading-relaxed">{item.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. Code Highlight */}
          {project.codeHighlight && (
            <div className="rounded-xl bg-obsidian-deep border border-charcoal-border overflow-hidden">
              <div className="bg-graphite px-4 py-2.5 border-b border-charcoal-border flex items-center justify-between font-mono">
                <div className="flex items-center gap-2">
                  <Code className="w-4 h-4 text-accent-rust" />
                  <span className="text-xs text-warm-white">{project.codeHighlight.title}</span>
                  <span className="px-2 py-0.5 rounded text-[9px] bg-charcoal text-warm-stone border border-charcoal-border uppercase">NB / 27 &bull; CODE SAMPLE</span>
                </div>
                <span className="text-[10px] text-warm-muted uppercase">{project.codeHighlight.language}</span>
              </div>
              <div className="p-4 overflow-x-auto">
                <pre className="text-[11px] font-mono text-warm-white leading-relaxed">
                  <code>{project.codeHighlight.code}</code>
                </pre>
              </div>
            </div>
          )}

          {/* 6. Measurable Outcomes & Learnings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-obsidian border border-charcoal-border space-y-3">
              <div className="flex items-center gap-2 text-accent-rust font-mono font-bold text-xs uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                Verified Engineering Outcomes
              </div>
              <ul className="space-y-2 text-xs text-warm-stone">
                {project.measurableOutcomes.map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-accent-rust">&bull;</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-obsidian border border-charcoal-border space-y-3">
              <div className="flex items-center gap-2 text-accent-rust font-mono font-bold text-xs uppercase tracking-wider">
                <Lightbulb className="w-4 h-4" />
                Engineering Takeaways
              </div>
              <ul className="space-y-2 text-xs text-warm-stone">
                {project.keyLearnings.map((learning, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-accent-rust">&bull;</span>
                    <span>{learning}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-obsidian p-4 border-t border-charcoal-border flex items-center justify-between font-mono text-xs text-warm-muted">
          <span>Repository: {project.repoName || 'Nilay2214'}</span>
          <button
            onClick={() => {
              playClick();
              onClose();
            }}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-charcoal hover:bg-charcoal-hover text-warm-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Close Study</span>
          </button>
        </div>
      </div>
    </div>
  );
};
