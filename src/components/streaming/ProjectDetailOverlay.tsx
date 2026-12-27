import React, { useRef, useState } from 'react';
import { X, ExternalLink, CheckCircle2, Layers, ShieldCheck, Database, ArrowLeft, Users, Wrench } from 'lucide-react';
import { Github } from '../common/Icons';
import { ProjectCaseStudy } from '../../types/portfolio';
import { useModalBehavior } from '../../hooks/useModalBehavior';
import { CaseStudyArchitecture } from './CaseStudyArchitecture';

interface ProjectDetailOverlayProps {
  project: ProjectCaseStudy | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDetailOverlay: React.FC<ProjectDetailOverlayProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [imgIdx, setImgIdx] = useState<number>(0);
  useModalBehavior(isOpen && project !== null, onClose, modalRef);

  if (!isOpen || !project) return null;

  const previews = project.previewImages ?? [];
  const currentImg = previews[imgIdx] || previews[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-overlay-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative w-full max-w-4xl max-h-[92vh] bg-stream-surface border border-stream-border rounded-2xl shadow-2xl flex flex-col overflow-hidden my-auto focus:outline-none"
      >
        {/* Top Bar */}
        <div className="bg-stream-bg px-5 sm:px-6 py-4 border-b border-stream-border flex items-center justify-between gap-3 font-mono">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2 py-0.5 rounded bg-stream-red text-stream-text text-xs font-bold shrink-0">
              {project.projectNumber}
            </span>
            <span className="text-xs text-stream-text font-semibold truncate">{project.title}</span>
            <span className="text-xs text-stream-dim hidden sm:inline shrink-0">
              &bull; {project.timeline}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stream-text hover:bg-stream-text/90 text-xs font-bold text-stream-bg transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Live App</span>
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stream-card hover:bg-stream-card-hover text-xs font-semibold text-stream-text border border-stream-border transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="p-1.5 rounded-md text-stream-muted hover:text-stream-text hover:bg-stream-card transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-6 sm:p-8 space-y-8 font-sans">
          {/* Genuine Project Screenshots (if available) */}
          {currentImg && (
            <div className="space-y-3">
              <div className="rounded-xl overflow-hidden border border-stream-border bg-stream-bg">
                <img
                  src={currentImg.src}
                  alt={currentImg.alt}
                  className="w-full h-auto max-h-[380px] object-cover object-top"
                />
              </div>
              {previews.length > 1 && (
                <div className="flex flex-wrap gap-2">
                  {previews.map((p, idx) => (
                    <button
                      key={p.src}
                      type="button"
                      onClick={() => setImgIdx(idx)}
                      className={`px-3 py-1 rounded text-xs font-mono border cursor-pointer transition-colors ${
                        imgIdx === idx
                          ? 'bg-stream-red text-stream-text border-stream-red font-semibold'
                          : 'bg-stream-card text-stream-muted border-stream-border hover:text-stream-text'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Overview */}
          <div className="space-y-3">
            <h2
              id="project-overlay-title"
              className="text-2xl sm:text-3xl font-display font-bold text-stream-text"
            >
              {project.title} — {project.subtitle}
            </h2>
            <p className="text-sm sm:text-base text-stream-muted leading-relaxed">{project.tagline}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded text-xs font-mono bg-stream-card text-stream-text border border-stream-border"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Problem & Engineering Approach */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl bg-stream-card border border-stream-border space-y-2">
              <p className="font-mono font-bold text-xs uppercase tracking-wider text-stream-red">
                Problem Statement
              </p>
              <p className="text-xs sm:text-sm text-stream-muted leading-relaxed">{project.problem}</p>
            </div>
            <div className="p-5 rounded-xl bg-stream-card border border-stream-border space-y-2">
              <p className="font-mono font-bold text-xs uppercase tracking-wider text-stream-text">
                Implemented Solution
              </p>
              <p className="text-xs sm:text-sm text-stream-muted leading-relaxed">{project.approach}</p>
            </div>
          </div>

          {/* Contribution & Architecture */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl bg-stream-card border border-stream-border space-y-2">
              <div className="flex items-center gap-2 text-stream-red font-mono font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Engineering Contribution</span>
              </div>
              <p className="text-xs sm:text-sm text-stream-muted leading-relaxed">
                {project.myContribution}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-stream-card border border-stream-border space-y-2">
              <div className="flex items-center gap-2 text-stream-text font-mono font-bold text-xs uppercase tracking-wider">
                <Database className="w-4 h-4 text-stream-red" />
                <span>Architecture &amp; Persistence</span>
              </div>
              <p className="text-xs sm:text-sm text-stream-muted leading-relaxed">
                {project.architectureDescription}
              </p>
            </div>
          </div>

          {/* Role Workflows */}
          <div className="space-y-3">
            <h3 className="flex items-center gap-2 text-xs font-mono font-bold text-stream-text uppercase tracking-wider">
              <Users className="w-4 h-4 text-stream-red" />
              <span>Implemented Workflows</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.workflows.map((wf) => (
                <div key={wf.actor} className="p-4 rounded-xl bg-stream-card border border-stream-border space-y-2">
                  <h4 className="text-xs font-mono font-bold text-stream-red uppercase">{wf.actor}</h4>
                  <ul className="space-y-1.5">
                    {wf.capabilities.map((cap, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-stream-muted leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-stream-red shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Architecture & Synthetic Demonstrations */}
          <CaseStudyArchitecture key={project.id} projectId={project.id} />

          {/* Engineering Challenges & Solutions */}
          {project.keyChallenges.length > 0 && (
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-xs font-mono font-bold text-stream-text uppercase tracking-wider">
                <Wrench className="w-4 h-4 text-stream-red" aria-hidden="true" />
                <span>Engineering Challenges &amp; Solutions</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.keyChallenges.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-stream-card border border-stream-border space-y-2">
                    <p className="text-xs font-semibold text-stream-text">{item.challenge}</p>
                    <p className="text-xs text-stream-muted leading-relaxed">{item.solution}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Architecture Flow */}
          <div className="p-5 rounded-xl bg-stream-card border border-stream-border space-y-3">
            <div className="flex items-center gap-2 text-stream-text font-mono font-bold text-xs uppercase tracking-wider">
              <Layers className="w-4 h-4 text-stream-red" />
              <span>Execution Flow</span>
            </div>
            <ol className="space-y-2 font-mono text-xs">
              {project.architectureFlow.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-stream-muted">
                  <span className="text-stream-red font-bold">0{idx + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-stream-bg px-6 py-4 border-t border-stream-border flex items-center justify-between font-mono text-xs">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-stream-muted hover:text-stream-text transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Shelves</span>
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-stream-red hover:text-stream-red-hover font-semibold transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Source Repository &rarr;</span>
          </a>
        </div>
      </div>
    </div>
  );
};
