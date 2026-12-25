import React from 'react';
import { Play, ExternalLink, Terminal } from 'lucide-react';
import { Github } from '../common/Icons';
import { ProjectCaseStudy } from '../../types/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { trackEvent } from '../../utils/analytics';

interface ProjectPosterCardProps {
  project: ProjectCaseStudy;
  onSelect: (project: ProjectCaseStudy) => void;
  isFeatured?: boolean;
}

export const ProjectPosterCard: React.FC<ProjectPosterCardProps> = ({
  project,
  onSelect,
  isFeatured = false,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const mainPreview = project.previewImages?.[0];

  return (
    <article
      className={`snap-start shrink-0 rounded-xl bg-stream-card border border-stream-border overflow-hidden flex flex-col justify-between group transition-all duration-300 ${
        isFeatured
          ? 'w-[88vw] sm:w-[540px] lg:w-[640px] hover:border-stream-red/70'
          : 'w-[84vw] sm:w-[420px] lg:w-[480px] hover:border-stream-muted/60'
      } ${
        prefersReducedMotion ? '' : 'md:hover:-translate-y-1.5 md:hover:shadow-2xl'
      }`}
    >
      {/* Poster Visual */}
      <button
        type="button"
        onClick={() => {
          trackEvent('project_open', { projectId: project.id });
          onSelect(project);
        }}
        aria-label={`Open ${project.title} details`}
        className="relative w-full aspect-[16/9] bg-stream-surface overflow-hidden text-left cursor-pointer focus:outline-none"
      >
        {mainPreview ? (
          <img
            src={mainPreview.src}
            alt={mainPreview.alt}
            width={16}
            height={9}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-stream-surface to-stream-bg font-mono">
            <div className="flex items-center justify-between text-[11px] text-stream-muted border-b border-stream-border pb-2.5">
              <span className="flex items-center gap-2 text-stream-text font-semibold">
                <Terminal className="w-3.5 h-3.5 text-stream-red" />
                <span>src/com/exam</span>
              </span>
              <span>Core Java &bull; JDBC &bull; MySQL</span>
            </div>
            <div className="space-y-1.5 text-xs text-stream-muted my-auto">
              <div><span className="text-stream-red">main/</span>MainApp.java</div>
              <div><span className="text-stream-red">dao/</span>UserDAO.java &bull; UserDAOImpl.java</div>
              <div><span className="text-stream-red">model/</span>User.java</div>
              <div><span className="text-stream-red">util/</span>DBUtil.java</div>
            </div>
            <div className="text-[10px] text-stream-dim">Console Examination &amp; DAO System</div>
          </div>
        )}

        {/* Bottom gradient + Origin badge */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-stream-card via-transparent to-black/35 pointer-events-none"
          aria-hidden="true"
        />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded bg-stream-red text-stream-text font-mono font-bold text-[10px] uppercase tracking-wider shadow">
            {project.projectNumber} {isFeatured ? '· Featured Original' : ''}
          </span>
        </div>

        {/* Hover Information Reveal Strip */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 opacity-95 md:opacity-0 md:translate-y-1 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300">
          <span className="px-2.5 py-1 rounded bg-stream-bg/90 border border-stream-border text-[11px] font-mono text-stream-text">
            {project.workflows.length} Workflows &bull; Architecture
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stream-text text-stream-bg font-sans font-bold text-xs shadow-lg">
            <Play className="w-3 h-3 fill-current" />
            <span>Details</span>
          </span>
        </div>
      </button>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-stream-muted">
            <span>{project.subtitle}</span>
            <span className="shrink-0">{project.timeline}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-display font-bold text-stream-text group-hover:text-white transition-colors">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-stream-muted leading-relaxed line-clamp-2">
            {project.tagline}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-stream-surface text-stream-muted border border-stream-border"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-stream-border">
            <button
              type="button"
              onClick={() => {
                trackEvent('project_open', { projectId: project.id });
                onSelect(project);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-stream-text hover:bg-stream-text/90 active:scale-[0.98] text-stream-bg font-sans font-bold text-xs transition-all cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Open Details</span>
            </button>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('project_github_click', { projectId: project.id })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-stream-surface hover:bg-stream-card-hover text-stream-text border border-stream-border font-mono text-xs transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('project_demo_click', { projectId: project.id })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-stream-surface hover:bg-stream-card-hover text-stream-muted hover:text-stream-text border border-stream-border font-mono text-xs transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-stream-red" />
                <span>Live</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
