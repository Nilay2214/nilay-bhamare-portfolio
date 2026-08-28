import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { projects } from '../../data/portfolioData';
import { ProjectCaseStudy } from '../../types/portfolio';
import { ExternalLink, ArrowRight, Layers, ShieldCheck } from 'lucide-react';
import { Github } from '../common/Icons';
import { useSound } from '../../context/SoundContext';
import { MagneticButton } from '../common/MagneticButton';
import { trackEvent } from '../../utils/analytics';

interface ProjectsProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const { playClick, playHover } = useSound();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Full-Stack', 'AI & Backend', 'Frontend & Tools'];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        chapterNumber="03"
        chapterTitle="projects"
        title="FEATURED PROJECTS"
        subtitle="Real full-stack systems built with Spring Boot, React, and Python with live code highlights and architecture flows."
      />

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              playClick();
              setActiveCategory(cat);
            }}
            onMouseEnter={playHover}
            className={`px-4 py-2 rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer ${
              activeCategory === cat
                ? 'bg-warm-white text-obsidian font-bold'
                : 'bg-charcoal hover:bg-charcoal-hover text-warm-stone border border-charcoal-border'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Major Editorial Project Showcases (One Dominating Scene at a Time) */}
      <div className="space-y-20">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="border border-charcoal-border bg-graphite rounded-3xl p-6 sm:p-10 lg:p-12 space-y-8 shadow-2xl hover:border-warm-stone/40 transition-colors"
          >
            {/* Project Header Bar with Quick Stack Metadata & Proof of Work */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-charcoal-border">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono font-bold text-xs text-accent-rust">
                  0{project.projectNumber} — {project.title}
                </span>
                <span className="text-xs font-mono text-warm-muted">
                  &bull; {project.category} &bull; {project.timeline}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-charcoal text-warm-stone border border-charcoal-border">
                  <ShieldCheck className="w-3 h-3 text-accent-rust" />
                  NB / 27 &bull; CASE STUDY
                </span>
              </div>
              <span className="text-xs font-mono text-accent-rust font-semibold">
                ROLE: {project.role}
              </span>
            </div>

            {/* Title & Tagline */}
            <div className="space-y-3">
              <h3 className="text-2xl sm:text-4xl md:text-5xl font-display font-extrabold text-warm-white tracking-tight uppercase">
                {project.title}
              </h3>
              <p className="text-sm sm:text-base text-warm-stone max-w-3xl leading-relaxed font-sans">
                {project.tagline}
              </p>
            </div>

            {/* Quick-Scan Metadata Strip */}
            <div className="p-4 rounded-xl bg-obsidian border border-charcoal-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-mono">
              <div>
                <span className="text-warm-muted text-[10px] uppercase block">CORE TECHNOLOGIES:</span>
                <span className="text-warm-white font-bold">{project.technologies.slice(0, 3).join(' · ')}</span>
              </div>
              <div>
                <span className="text-warm-muted text-[10px] uppercase block">ARCHITECTURE TYPE:</span>
                <span className="text-accent-rust font-bold">
                  {project.category === 'Full-Stack' ? 'Spring Boot REST + MySQL' : project.category === 'AI & Backend' ? 'FastAPI RAG + FAISS' : 'React.js Component System'}
                </span>
              </div>
              <div className="sm:col-span-2 lg:col-span-1">
                <span className="text-warm-muted text-[10px] uppercase block">KEY OUTCOME:</span>
                <span className="text-warm-stone font-bold">{project.measurableOutcomes[0]}</span>
              </div>
            </div>

            {/* Centerpiece Architecture & Execution Flow Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Architecture Visualization Box (7 cols) */}
              <div
                data-cursor="view"
                onClick={() => {
                  playClick();
                  onSelectProject(project);
                }}
                className="lg:col-span-7 bg-obsidian rounded-2xl border border-charcoal-border p-6 sm:p-8 space-y-6 cursor-pointer hover:border-accent-rust/50 transition-colors group"
              >
                <div className="flex items-center justify-between pb-3 border-b border-charcoal-border text-xs font-mono">
                  <span className="flex items-center gap-2 text-accent-rust font-semibold">
                    <Layers className="w-4 h-4" />
                    SYSTEM ARCHITECTURE &bull; EXECUTION FLOW
                  </span>
                  <span className="text-[10px] text-warm-muted uppercase group-hover:text-warm-white transition-colors">
                    Click to Open Full Study &rarr;
                  </span>
                </div>

                {/* Execution Flow Steps */}
                <div className="space-y-3 font-mono text-xs">
                  {project.architectureFlow ? (
                    project.architectureFlow.map((step, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-3 text-warm-stone group-hover:text-warm-white transition-colors">
                        <span className="text-accent-rust font-bold">0{sIdx + 1}.</span>
                        <span className="leading-relaxed">{step}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-warm-stone leading-relaxed">{project.architectureDescription}</p>
                  )}
                </div>

                <div className="pt-4 border-t border-charcoal-border flex items-center justify-between text-[11px] font-mono text-warm-muted">
                  <span>REPOSITORY: {project.repoName || 'github.com/Nilay2214'}</span>
                  <span className="text-accent-rust">1-Click Inspect &rarr;</span>
                </div>
              </div>

              {/* Problem, Challenge & Solution Breakdown (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                {/* The Problem */}
                <div className="p-5 rounded-2xl bg-obsidian border border-charcoal-border space-y-1.5">
                  <span className="text-xs font-mono text-warm-muted font-bold uppercase block">
                    THE PROBLEM SOLVED:
                  </span>
                  <p className="text-xs sm:text-sm text-warm-stone leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                {/* Why This Approach / The Approach */}
                <div className="p-5 rounded-2xl bg-obsidian border border-charcoal-border space-y-1.5">
                  <span className="text-xs font-mono text-accent-rust font-bold uppercase block">
                    WHY THIS APPROACH:
                  </span>
                  <p className="text-xs sm:text-sm text-warm-stone leading-relaxed">
                    {project.whyApproach || project.approach}
                  </p>
                </div>

                {/* Key Challenge Highlight */}
                {project.keyChallenges.length > 0 && (
                  <div className="p-5 rounded-2xl bg-obsidian border border-charcoal-border space-y-1.5">
                    <span className="text-xs font-mono text-warm-white font-bold uppercase block">
                      KEY CHALLENGE &amp; SOLUTION:
                    </span>
                    <p className="text-xs text-warm-stone leading-relaxed">
                      {project.keyChallenges[0].solution}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Tech Stack Chips & Action CTAs */}
            <div className="pt-6 border-t border-charcoal-border flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-md text-xs font-mono bg-obsidian text-warm-stone border border-charcoal-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton
                  onClick={() => {
                    playClick();
                    trackEvent('project_open', { projectId: project.id, projectTitle: project.title });
                    onSelectProject(project);
                  }}
                  onMouseEnter={playHover}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-warm-white hover:bg-warm-stone text-obsidian font-mono font-bold text-xs uppercase tracking-wider focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-rust cursor-pointer"
                >
                  <span>Open Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </MagneticButton>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      playClick();
                      trackEvent('project_github_click', { projectId: project.id, projectTitle: project.title });
                    }}
                    onMouseEnter={playHover}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-obsidian hover:bg-charcoal text-warm-stone hover:text-warm-white border border-charcoal-border font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-rust cursor-pointer"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source Code</span>
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      playClick();
                      trackEvent('project_demo_click', { projectId: project.id, projectTitle: project.title });
                    }}
                    onMouseEnter={playHover}
                    className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-obsidian hover:bg-charcoal text-warm-stone hover:text-warm-white border border-charcoal-border text-xs font-mono transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-rust cursor-pointer"
                    title="Live Demo"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Demo</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
