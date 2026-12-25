import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Download,
  Mail,
  MapPin,
  GraduationCap,
  CheckCircle2,
  ArrowUpRight,
  BriefcaseBusiness,
  Layers,
  ExternalLink,
  Server,
  Code2,
  Database,
  Wrench,
} from 'lucide-react';
import { Github, Linkedin } from '../components/common/Icons';
import { personalInfo, projects, experiences, certifications } from '../data/portfolioData';
import { ProjectCaseStudy } from '../types/portfolio';
import { ContactPanel } from '../components/streaming/ContactPanel';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MagneticWrap, TiltCard } from '../components/ui/MotionPrimitives';

interface RecruiterPageProps {
  onOpenResume: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onShowToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const RECRUITER_SKILL_GROUPS = [
  {
    id: 'backend',
    category: 'Backend',
    icon: <Server className="w-4 h-4 text-stream-red" aria-hidden="true" />,
    items: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'REST APIs', 'JDBC', 'Hibernate / JPA'],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    icon: <Code2 className="w-4 h-4 text-stream-red" aria-hidden="true" />,
    items: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'database',
    category: 'Database',
    icon: <Database className="w-4 h-4 text-stream-red" aria-hidden="true" />,
    items: ['MySQL', 'SQL'],
  },
  {
    id: 'tools',
    category: 'Tools',
    icon: <Wrench className="w-4 h-4 text-stream-red" aria-hidden="true" />,
    items: ['Git', 'GitHub', 'Maven', 'Postman', 'Docker', 'Linux'],
  },
];

export const RecruiterPage: React.FC<RecruiterPageProps> = ({
  onOpenResume,
  onSelectProject,
  onShowToast,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedSkillGroup, setSelectedSkillGroup] = useState<string>('all');
  const campusJobs = projects[0];
  const onlineExam = projects[1];

  const scrollTo = (id: string) =>
    window.dispatchEvent(new CustomEvent('spider:navigate-section', { detail: { href: `#${id}` } }));

  return (
    <div className="pt-20 sm:pt-24">
      {/* HERO — 10-SECOND RECRUITER OVERVIEW */}
      <section
        id="overview"
        data-spider-id="spider-hero"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 border-b border-stream-border"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stream-card border border-stream-border text-xs font-mono text-stream-muted">
              <span className="w-2 h-2 rounded-full bg-stream-red" aria-hidden="true" />
              <span>Recruiter Overview &bull; {personalInfo.availability}</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-stream-text uppercase leading-[1.02]">
                {personalInfo.name}
              </h1>
              <p className="font-display font-semibold text-base sm:text-xl text-stream-text/90 tracking-wide uppercase">
                JAVA BACKEND &amp; FULL STACK DEVELOPER
              </p>
              <p className="font-mono text-xs sm:text-sm text-stream-red font-medium uppercase tracking-wider">
                INFORMATION TECHNOLOGY &middot; CLASS OF 2027
              </p>
              <motion.div
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="h-[2px] w-24 bg-stream-red origin-left pt-0.5"
              />
            </div>

            <p className="text-sm sm:text-base text-stream-muted leading-relaxed max-w-2xl">
              Final-year Information Technology engineering student specializing in{' '}
              <span className="text-stream-text font-medium">Java, Spring Boot, Spring Security, REST APIs, MySQL</span>,
              and <span className="text-stream-text font-medium">React</span>. Focused on clean layered architecture,
              relational database integrity, and production-ready full-stack web applications.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-stream-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-stream-red shrink-0" aria-hidden="true" />
                <span>Pune / Nashik, Maharashtra</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-stream-red shrink-0" aria-hidden="true" />
                <span>Zeal College of Engineering (SPPU)</span>
              </span>
            </div>

            {/* Primary Magnetic Recruiter CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-stream-red hover:bg-stream-red-hover text-stream-text text-sm font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red"
                >
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>View Resume</span>
                </button>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href={personalInfo.social.resumeUrl}
                  download={personalInfo.resumeDownloadName}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-stream-card hover:bg-stream-card-hover border border-stream-border text-stream-text text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red"
                >
                  <Download className="w-4 h-4 text-stream-red shrink-0" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </MagneticWrap>

              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-stream-surface hover:bg-stream-card border border-stream-border text-stream-text text-sm font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red"
                >
                  <Mail className="w-4 h-4 text-stream-red shrink-0" aria-hidden="true" />
                  <span>Contact Me</span>
                </button>
              </MagneticWrap>
            </div>

            {/* GitHub & LinkedIn */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-stream-muted hover:text-stream-text transition-colors"
              >
                <Github className="w-4 h-4 text-stream-red" aria-hidden="true" />
                <span>GitHub (@Nilay2214)</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-stream-muted hover:text-stream-text transition-colors"
              >
                <Linkedin className="w-4 h-4 text-stream-red" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={personalInfo.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-stream-muted hover:text-stream-text transition-colors"
              >
                <Code2 className="w-4 h-4 text-stream-blue-highlight" aria-hidden="true" />
                <span>LeetCode</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Portrait + Quick Snapshot */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="relative w-full max-w-[340px] rounded-2xl bg-gradient-to-b from-stream-surface to-stream-bg border border-stream-border overflow-hidden pt-6 px-4 shadow-2xl">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 35%, rgba(201, 33, 53, 0.14), transparent 65%)',
                }}
                aria-hidden="true"
              />
              <img
                src={personalInfo.images.hero}
                alt="Nilay Bhamare — Java Backend and Full-Stack Developer"
                width={1060}
                height={984}
                fetchPriority="high"
                decoding="async"
                className="relative z-10 w-full h-auto max-h-[340px] object-contain object-bottom mx-auto select-none"
                style={{ filter: 'drop-shadow(0 18px 36px rgba(0, 0, 0, 0.85))' }}
              />
              <div className="relative z-10 border-t border-stream-border bg-stream-bg/90 backdrop-blur-sm -mx-4 px-4 py-3 flex items-center justify-between text-[11px] font-mono">
                <span className="text-stream-text font-semibold">Class of 2027 &bull; IT</span>
                <span className="text-stream-muted">Java &bull; Spring Boot &bull; React</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 10-Second Candidate Highlights */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-10">
          {[
            { label: 'Target Roles', value: 'Java Backend / Full-Stack' },
            { label: 'Core Stack', value: 'Java 17 · Spring Boot · MySQL · React' },
            { label: 'Featured Projects', value: 'CampusJobs · Online Exam System' },
            { label: 'Education', value: 'B.E. IT (2023–2027) · SPPU' },
          ].map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-xl bg-stream-surface/80 border border-stream-border space-y-1"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-stream-dim block">
                {item.label}
              </span>
              <p className="text-xs sm:text-sm font-semibold text-stream-text">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION A — INTERACTIVE SKILLS CONSTELLATION / GROUPS */}
      <motion.section
        id="skills"
        data-spider-id="spider-skills"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.4 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 border-b border-stream-border"
      >
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stream-red font-semibold block">
              Section A &bull; Verified Capabilities
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-stream-text">
              Technical Skills
            </h2>
            <p className="text-sm text-stream-muted">
              Select a category to highlight its technologies across backend, frontend, database, and tooling.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedSkillGroup === 'all'}
              onClick={() => setSelectedSkillGroup('all')}
              className={`px-3 py-1.5 rounded-md font-mono text-xs border transition-colors cursor-pointer ${
                selectedSkillGroup === 'all'
                  ? 'bg-stream-red text-stream-text border-stream-red font-semibold'
                  : 'bg-stream-card text-stream-muted border-stream-border hover:text-stream-text'
              }`}
            >
              All
            </button>
            {RECRUITER_SKILL_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={selectedSkillGroup === g.id}
                onClick={() => setSelectedSkillGroup(g.id)}
                className={`px-3 py-1.5 rounded-md font-mono text-xs border transition-colors cursor-pointer ${
                  selectedSkillGroup === g.id
                    ? 'bg-stream-red text-stream-text border-stream-red font-semibold'
                    : 'bg-stream-card text-stream-muted border-stream-border hover:text-stream-text'
                }`}
              >
                {g.category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {RECRUITER_SKILL_GROUPS.map((group) => {
            const isHighlighted = selectedSkillGroup === 'all' || selectedSkillGroup === group.id;
            return (
              <div
                key={group.category}
                className={`p-5 sm:p-6 rounded-xl border transition-all duration-300 space-y-4 ${
                  isHighlighted
                    ? 'bg-stream-card/90 border-stream-border opacity-100'
                    : 'bg-stream-card/40 border-stream-border/50 opacity-45'
                } ${selectedSkillGroup === group.id ? 'border-stream-red/70 shadow-lg' : ''}`}
              >
                <div className="flex items-center justify-between border-b border-stream-border/70 pb-3">
                  <div className="flex items-center gap-2.5">
                    {group.icon}
                    <h3 className="font-display font-bold text-lg text-stream-text">{group.category}</h3>
                  </div>
                  <span className="font-mono text-[11px] text-stream-dim">{group.items.length} skills</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill, idx) => (
                    <motion.span
                      key={skill}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: idx * 0.03 }}
                      className="px-3 py-1.5 rounded-md bg-stream-surface border border-stream-border text-xs font-mono text-stream-text"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* SECTION B — FEATURED PROJECTS WITH 3D TILT */}
      <motion.section
        id="projects"
        data-spider-id="spider-projects"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.4 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 border-b border-stream-border"
      >
        <div className="mb-8 space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stream-red font-semibold block">
            Section B &bull; Featured Software Products
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-stream-text">
            Featured Projects
          </h2>
          <p className="text-sm text-stream-muted">
            Verified full-stack and Core Java applications with direct source repositories and architecture case studies.
          </p>
        </div>

        <div className="space-y-6">
          {campusJobs && (
            <div id="spider-campusjobs" data-spider-id="spider-campusjobs">
              <TiltCard>
                <article className="rounded-2xl bg-stream-card/90 border border-stream-border hover:border-stream-red/70 transition-colors overflow-hidden group">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 bg-stream-surface border-b lg:border-b-0 lg:border-r border-stream-border p-4 flex flex-col justify-between gap-3">
                    <div className="rounded-lg overflow-hidden border border-stream-border bg-stream-bg aspect-video">
                      <img
                        src={campusJobs.previewImages?.[0]?.src || '/images/campusjobs-home.png'}
                        alt={campusJobs.previewImages?.[0]?.alt || 'CampusJobs landing interface'}
                        width={16}
                        height={9}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['React.js', 'Spring Boot', 'Java', 'MySQL', 'Spring Security', 'JWT'].map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-stream-bg border border-stream-border text-[11px] font-mono text-stream-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-widest text-stream-red font-semibold">
                          01 &bull; Primary Featured Project
                        </span>
                        <span className="font-mono text-xs text-stream-dim">{campusJobs.timeline}</span>
                      </div>
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-stream-text">
                        {campusJobs.title} &mdash; {campusJobs.subtitle}
                      </h3>
                      <p className="text-sm text-stream-muted leading-relaxed">{campusJobs.tagline}</p>

                      <div className="space-y-2 pt-2">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-stream-dim">
                          Verified Capabilities
                        </p>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-stream-text/90">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-stream-red shrink-0 mt-0.5" aria-hidden="true" />
                            <span>Role-based Student, Recruiter, and Admin portals with stateless JWT &amp; tokenVersion revocation.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-stream-red shrink-0 mt-0.5" aria-hidden="true" />
                            <span>Validated PDF resume uploads (&le; 5 MB, %PDF- magic-byte check) and duplicate application prevention.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-stream-red shrink-0 mt-0.5" aria-hidden="true" />
                            <span>Spring Data JPA &amp; Hibernate persistence on MySQL 8.0 with MockMvc controller test coverage.</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-stream-border">
                      <button
                        type="button"
                        onClick={() => onSelectProject(campusJobs)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-stream-red hover:bg-stream-red-hover text-stream-text text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Project Details</span>
                      </button>

                      <a
                        href={campusJobs.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-stream-surface hover:bg-stream-card-hover border border-stream-border text-stream-text text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <Github className="w-4 h-4 text-stream-red shrink-0" aria-hidden="true" />
                        <span>GitHub Repository</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>

                      {campusJobs.liveUrl && (
                        <a
                          href={campusJobs.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-mono text-stream-muted hover:text-stream-text transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-stream-red" aria-hidden="true" />
                          <span>Live App</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </TiltCard>
            </div>
          )}

          {onlineExam && (
            <div id="spider-online-exam" data-spider-id="spider-online-exam">
              <TiltCard>
              <article className="rounded-2xl bg-stream-card/85 border border-stream-border hover:border-stream-red/60 transition-colors p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-stream-red font-semibold">
                    02 &bull; Core Java &amp; JDBC System
                  </span>
                  <span className="font-mono text-xs text-stream-dim">{onlineExam.timeline}</span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-stream-text">
                    {onlineExam.title} &mdash; {onlineExam.subtitle}
                  </h3>
                  <p className="text-sm text-stream-muted leading-relaxed">{onlineExam.tagline}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  {onlineExam.workflows.map((wf) => (
                    <div key={wf.actor} className="p-4 rounded-xl bg-stream-surface border border-stream-border space-y-2">
                      <p className="font-mono text-xs font-semibold text-stream-text">{wf.actor}</p>
                      <ul className="space-y-1 text-xs text-stream-muted">
                        {wf.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2">
                            <span className="text-stream-red">&bull;</span>
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stream-border">
                  <div className="flex flex-wrap gap-1.5">
                    {onlineExam.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-stream-bg border border-stream-border text-[11px] font-mono text-stream-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(onlineExam)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-stream-red hover:bg-stream-red-hover text-stream-text text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <span>Project Details</span>
                    </button>
                    <a
                      href={onlineExam.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-stream-surface hover:bg-stream-card-hover border border-stream-border text-stream-text text-xs font-semibold transition-colors"
                    >
                      <Github className="w-3.5 h-3.5 text-stream-red" aria-hidden="true" />
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </TiltCard>
            </div>
          )}
        </div>
      </motion.section>

      {/* SECTION C — ANIMATED VERTICAL EDUCATION & TRAINING TIMELINE */}
      <section id="spider-education" data-spider-id="spider-education" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 border-b border-stream-border">
        <div className="mb-8 space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stream-red font-semibold block">
            Section C &bull; Academic &amp; Training Timeline
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-stream-text">
            Education &amp; Technical Training
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 space-y-6">
          {/* Scroll-Animated Vertical Spine */}
          <motion.div
            initial={prefersReducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-gradient-to-b from-stream-red via-stream-red/50 to-stream-border origin-top"
            aria-hidden="true"
          />

          {/* Item 1: Zeal College of Engineering */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="relative p-6 sm:p-7 rounded-xl bg-stream-card/85 border border-stream-border space-y-4"
          >
            <span
              className="absolute -left-[23px] sm:-left-[27px] top-7 w-3.5 h-3.5 rounded-full bg-stream-red border-2 border-stream-bg shadow-[0_0_12px_rgba(229,9,20,0.6)]"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-stream-surface border border-stream-border flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5 text-stream-red" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-stream-text">
                    Zeal College of Engineering
                  </h3>
                  <p className="text-xs font-mono text-stream-muted">
                    Savitribai Phule Pune University
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded bg-stream-surface border border-stream-border font-mono text-[11px] text-stream-red shrink-0">
                2023–2027
              </span>
            </div>

            <div className="space-y-2 pt-2 border-t border-stream-border/70">
              <p className="text-sm font-semibold text-stream-text">B.E. Information Technology</p>
              <p className="text-xs text-stream-muted">
                Core Coursework: Data Structures &amp; Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Computer Networks.
              </p>
            </div>
          </motion.div>

          {/* Item 2: Kiran Academy Training */}
          {experiences[0] && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="relative p-6 sm:p-7 rounded-xl bg-stream-card/85 border border-stream-border space-y-4"
            >
              <span
                className="absolute -left-[23px] sm:-left-[27px] top-7 w-3.5 h-3.5 rounded-full bg-stream-surface border-2 border-stream-red"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-stream-surface border border-stream-border flex items-center justify-center shrink-0">
                    <BriefcaseBusiness className="w-5 h-5 text-stream-red" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-stream-text">
                      {experiences[0].company}
                    </h3>
                    <p className="text-xs font-mono text-stream-muted">
                      Full Stack Web Development Training &bull; {experiences[0].role}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded bg-stream-surface border border-stream-border font-mono text-[11px] text-stream-muted shrink-0">
                  {experiences[0].period}
                </span>
              </div>

              <ul className="space-y-1.5 text-xs text-stream-muted">
                {experiences[0].description.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span className="text-stream-red">&bull;</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>

        {/* Verified Certifications Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
          {certifications.map((cert) => (
            <div key={cert.id} className="p-4 rounded-lg bg-stream-surface/70 border border-stream-border space-y-1">
              <p className="text-xs font-semibold text-stream-text">{cert.title}</p>
              <p className="text-[11px] font-mono text-stream-dim">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION D — RESUME SPOTLIGHT */}
      <section id="resume" data-spider-id="spider-resume" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 border-b border-stream-border">
        <div className="relative rounded-2xl p-[1px] bg-gradient-to-r from-stream-red/60 via-stream-border to-stream-red/40 overflow-hidden shadow-2xl">
          <div className="rounded-2xl bg-gradient-to-br from-stream-card to-stream-surface p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stream-red font-semibold block">
                Section D &bull; Verified PDF Resume
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-stream-text">
                Resume &mdash; {personalInfo.name}
              </h2>
              <p className="text-sm text-stream-muted">
                Inspect the full PDF directly in the browser or download a copy for your hiring pipeline.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <MagneticWrap>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-stream-red hover:bg-stream-red-hover text-stream-text text-sm font-semibold transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open Resume Viewer</span>
                </button>
              </MagneticWrap>
              <MagneticWrap>
                <a
                  href={personalInfo.social.resumeUrl}
                  download={personalInfo.resumeDownloadName}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-stream-bg hover:bg-stream-card border border-stream-border text-stream-text text-sm font-semibold transition-colors"
                >
                  <Download className="w-4 h-4 text-stream-red shrink-0" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </MagneticWrap>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E — CONTACT */}
      <ContactPanel onShowToast={onShowToast} />
    </div>
  );
};
