import React, { useRef } from 'react';
import { X, ExternalLink, CheckCircle2, AlertTriangle, Layers, Lightbulb, ArrowLeft, Users } from 'lucide-react';
import { Github } from '../common/Icons';
import { ProjectCaseStudy } from '../../types/portfolio';
import { useModalBehavior } from '../../hooks/useModalBehavior';

interface ProjectDetailModalProps {
  project: ProjectCaseStudy | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  useModalBehavior(isOpen && project !== null, onClose, modalRef);

  if (!isOpen || !project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stage/92 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative w-full max-w-4xl max-h-[92vh] bg-charcoal border border-hairline rounded-2xl shadow-2xl flex flex-col overflow-hidden my-auto focus:outline-none"
      >
        <div className="bg-stage px-5 sm:px-6 py-4 border-b border-hairline flex items-center justify-between gap-3 font-mono">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-0.5 rounded bg-bronze text-stage text-xs font-bold shrink-0">
              {project.projectNumber}
            </span>
            <span className="text-xs text-chalk font-semibold truncate">{project.title}</span>
            <span className="text-xs text-chalk-dim hidden sm:inline shrink-0">
              &bull; {project.timeline}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-chalk hover:bg-chalk/90 text-xs font-bold text-stage transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Live App</span>
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-charcoal-elevated hover:bg-charcoal-hover text-xs font-semibold text-chalk border border-hairline transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-bronze" />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="p-1.5 rounded-lg text-chalk-ash hover:text-chalk hover:bg-charcoal-elevated transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-charcoal text-chalk-ash space-y-8 font-sans">
          <div className="space-y-3">
            <h2
              id="case-study-modal-title"
              className="text-2xl sm:text-3xl font-display font-bold text-chalk tracking-tight"
            >
              {project.title} — {project.subtitle}
            </h2>
            <p className="text-chalk-ash text-sm sm:text-base leading-relaxed">{project.tagline}</p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded text-xs font-mono bg-stage text-chalk-ash border border-hairline"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl bg-stage border border-hairline space-y-2">
              <div className="flex items-center gap-2 text-chalk font-mono font-bold text-xs uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 text-bronze" />
                <span>Problem</span>
              </div>
              <p className="text-xs sm:text-sm text-chalk-ash leading-relaxed">{project.problem}</p>
            </div>

            <div className="p-5 rounded-xl bg-stage border border-hairline space-y-2">
              <div className="flex items-center gap-2 text-bronze font-mono font-bold text-xs uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>Approach &amp; Contribution</span>
              </div>
              <p className="text-xs sm:text-sm text-chalk-ash leading-relaxed">{project.approach}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="flex items-center gap-2 text-xs font-mono font-bold text-chalk uppercase tracking-wider">
              <Users className="w-4 h-4 text-bronze" />
              <span>Implemented Workflows</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.workflows.map((wf) => (
                <div key={wf.actor} className="p-4 rounded-xl bg-stage border border-hairline space-y-2">
                  <h4 className="text-xs font-mono font-bold text-bronze uppercase">{wf.actor}</h4>
                  <ul className="space-y-1.5">
                    {wf.capabilities.map((cap, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-chalk-ash leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-bronze shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-stage border border-hairline space-y-3">
            <div className="flex items-center gap-2 text-chalk font-mono font-bold text-xs uppercase tracking-wider">
              <Layers className="w-4 h-4 text-bronze" />
              <span>System Architecture Flow</span>
            </div>
            <p className="text-xs sm:text-sm text-chalk-ash leading-relaxed">
              {project.architectureDescription}
            </p>
            <ol className="space-y-2 pt-2 border-t border-hairline font-mono text-xs">
              {project.architectureFlow.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-chalk">
                  <span className="text-bronze font-bold">0{idx + 1}.</span>
                  <span className="text-chalk-ash">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {project.keyChallenges.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold text-chalk uppercase tracking-wider">
                Engineering Challenges &amp; Solutions
              </h3>
              <div className="space-y-3">
                {project.keyChallenges.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-stage border border-hairline space-y-1.5">
                    <p className="text-xs font-semibold text-chalk">{item.challenge}</p>
                    <p className="text-xs text-chalk-ash leading-relaxed">{item.solution}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="p-5 rounded-xl bg-stage border border-hairline space-y-2.5">
            <div className="flex items-center gap-2 text-chalk font-mono font-bold text-xs uppercase tracking-wider">
              <Lightbulb className="w-4 h-4 text-bronze" />
              <span>Key Learnings</span>
            </div>
            <ul className="space-y-1.5">
              {project.keyLearnings.map((learning, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-chalk-ash">
                  <span className="text-bronze font-mono">&bull;</span>
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-stage px-6 py-4 border-t border-hairline flex items-center justify-between font-mono text-xs">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-chalk-ash hover:text-chalk transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-bronze hover:text-bronze-hover font-semibold transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>View on GitHub &rarr;</span>
          </a>
        </div>
      </div>
    </div>
  );
};
