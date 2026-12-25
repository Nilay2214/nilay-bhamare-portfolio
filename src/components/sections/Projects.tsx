import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import { projects } from '../../data/portfolioData';
import { ProjectCaseStudy } from '../../types/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ArrowRight, ExternalLink, Terminal } from 'lucide-react';
import { Github } from '../common/Icons';
import { trackEvent } from '../../utils/analytics';

interface ProjectsProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const prefersReducedMotion = useReducedMotion();
  const [campusJobs, onlineExam] = projects;
  const [activePreviewIdx, setActivePreviewIdx] = useState<number>(0);

  const campusPreviews = campusJobs?.previewImages ?? [];
  const currentPreview = campusPreviews[activePreviewIdx] || campusPreviews[0];

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <SectionHeading
        chapterNumber="02"
        chapterTitle="projects"
        title="Selected Engineering Work"
        subtitle="Two core Java and full-stack applications with live repositories and architectural case studies."
      />

      <div className="space-y-12">
        {/* PROJECT 01 — CAMPUSJOBS */}
        {campusJobs && (
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="poster-card rounded-3xl p-6 sm:p-10 space-y-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-hairline">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-1 rounded-md bg-bronze text-stage font-mono font-bold text-xs">
                  {campusJobs.projectNumber}
                </span>
                <span className="text-xs font-mono text-chalk-ash uppercase tracking-wider">
                  {campusJobs.subtitle}
                </span>
              </div>
              <span className="text-xs font-mono text-bronze font-medium">
                {campusJobs.role} &middot; {campusJobs.timeline}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="rounded-2xl overflow-hidden border border-hairline bg-stage group shadow-2xl">
                  <div className="px-4 py-2.5 bg-charcoal-elevated border-b border-hairline flex items-center justify-between">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-hairline" />
                      <span className="w-2.5 h-2.5 rounded-full bg-hairline" />
                      <span className="w-2.5 h-2.5 rounded-full bg-hairline" />
                    </div>
                    <span className="text-[11px] font-mono text-chalk-ash truncate">
                      campus-job-amber.vercel.app
                    </span>
                    <span className="text-[10px] font-mono text-bronze uppercase">Live</span>
                  </div>

                  {currentPreview && (
                    <div className="aspect-[16/10] overflow-hidden bg-stage">
                      <img
                        src={currentPreview.src}
                        alt={currentPreview.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  )}
                </div>

                {campusPreviews.length > 1 && (
                  <div className="flex flex-wrap items-center gap-2">
                    {campusPreviews.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setActivePreviewIdx(idx)}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors cursor-pointer border ${
                          activePreviewIdx === idx
                            ? 'bg-chalk text-stage border-chalk font-semibold'
                            : 'bg-stage text-chalk-ash hover:text-chalk border-hairline'
                        }`}
                      >
                        {img.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-chalk tracking-tight">
                    {campusJobs.title}
                  </h3>
                  <p className="text-sm sm:text-base text-chalk-ash leading-relaxed">
                    {campusJobs.tagline}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-stage border border-hairline space-y-1.5">
                  <span className="text-[11px] font-mono text-bronze uppercase font-semibold block">
                    Engineering Contribution
                  </span>
                  <p className="text-xs sm:text-sm text-chalk-ash leading-relaxed">
                    {campusJobs.myContribution}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {campusJobs.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-stage text-chalk-ash border border-hairline"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('project_open', { projectId: campusJobs.id });
                      onSelectProject(campusJobs);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-chalk hover:bg-chalk/90 text-stage font-mono font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={campusJobs.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('project_github_click', { projectId: campusJobs.id })}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-charcoal-elevated hover:bg-charcoal-hover text-chalk border border-hairline font-mono text-xs transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 text-bronze" />
                    <span>GitHub</span>
                  </a>

                  {campusJobs.liveUrl && (
                    <a
                      href={campusJobs.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('project_demo_click', { projectId: campusJobs.id })}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-stage hover:bg-charcoal-elevated text-chalk-ash hover:text-chalk border border-hairline font-mono text-xs transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live App</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* PROJECT 02 — ONLINE EXAMINATION SYSTEM */}
        {onlineExam && (
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="poster-card rounded-3xl p-6 sm:p-10 space-y-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-hairline">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-1 rounded-md bg-stage border border-hairline text-chalk font-mono font-bold text-xs">
                  {onlineExam.projectNumber}
                </span>
                <span className="text-xs font-mono text-chalk-ash uppercase tracking-wider">
                  {onlineExam.subtitle}
                </span>
              </div>
              <span className="text-xs font-mono text-bronze font-medium">
                {onlineExam.role} &middot; {onlineExam.timeline}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-hairline bg-stage">
                  <div className="px-4 py-2.5 bg-charcoal-elevated border-b border-hairline flex items-center justify-between text-[11px] font-mono">
                    <span className="flex items-center gap-2 text-chalk font-semibold">
                      <Terminal className="w-3.5 h-3.5 text-bronze" />
                      <span>src/com/exam</span>
                    </span>
                    <span className="text-chalk-dim">Core Java CLI</span>
                  </div>
                  <div className="p-5 font-mono text-xs space-y-2 text-chalk-ash">
                    <div className="text-chalk font-semibold">Package Modules</div>
                    <div className="pl-3 border-l border-hairline space-y-1.5">
                      <div><span className="text-bronze">main/</span>MainApp.java</div>
                      <div><span className="text-bronze">dao/</span>UserDAO.java &bull; UserDAOImpl.java</div>
                      <div><span className="text-bronze">model/</span>User.java</div>
                      <div><span className="text-bronze">util/</span>DBUtil.java (JDBC)</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-2.5">
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-chalk tracking-tight">
                    {onlineExam.title}
                  </h3>
                  <p className="text-sm sm:text-base text-chalk-ash leading-relaxed">
                    {onlineExam.tagline}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-stage border border-hairline space-y-1.5">
                  <span className="text-[11px] font-mono text-bronze uppercase font-semibold block">
                    Engineering Contribution
                  </span>
                  <p className="text-xs sm:text-sm text-chalk-ash leading-relaxed">
                    {onlineExam.myContribution}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {onlineExam.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-stage text-chalk-ash border border-hairline"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('project_open', { projectId: onlineExam.id });
                      onSelectProject(onlineExam);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-chalk hover:bg-chalk/90 text-stage font-mono font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={onlineExam.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('project_github_click', { projectId: onlineExam.id })}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-stage hover:bg-charcoal-elevated text-chalk border border-hairline font-mono text-xs transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 text-bronze" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        )}
      </div>
    </section>
  );
};
