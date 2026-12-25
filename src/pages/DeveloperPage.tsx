import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowDown,
  Layers,
  Shield,
  Database,
  Server,
  Code2,
  Cpu,
  Terminal,
  CheckCircle2,
  ExternalLink,
  Play,
  Pause,
} from 'lucide-react';
import { Github } from '../components/common/Icons';
import { personalInfo, projects, experiences, education, codingProfiles } from '../data/portfolioData';
import { ProjectCaseStudy } from '../types/portfolio';
import { CodeShowcase } from '../components/streaming/CodeShowcase';
import { ContactPanel } from '../components/streaming/ContactPanel';
import { DeveloperTerminal } from '../components/developer/DeveloperTerminal';
import { TechConstellation } from '../components/developer/TechConstellation';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface DeveloperPageProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
  onShowToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  onSpiderReact?: (targetId: string, speech: string, pose: 'Pointing' | 'Landing' | 'Sitting') => void;
}

interface EngineeringCategory {
  id: string;
  label: string;
  summary: string;
  skills: { name: string; usage: string }[];
}

const ENGINEERING_CATEGORIES: EngineeringCategory[] = [
  {
    id: 'java',
    label: 'Java Ecosystem',
    summary: 'Core & Advanced Java 17 with strong OOP design, Collections, Streams, and exception safety.',
    skills: [
      { name: 'Core Java 17', usage: 'Domain models, Collections, Generics, Streams, and clean OOP hierarchies' },
      { name: 'Advanced Java & JDBC', usage: 'PreparedStatement queries, connection management, and DAO pattern' },
      { name: 'OOP & SOLID', usage: 'Interface-driven services, separation of concerns, and testable modules' },
    ],
  },
  {
    id: 'spring',
    label: 'Spring Framework',
    summary: 'Layered Spring Boot 3.x backend services with Spring MVC, Spring Security, and JPA.',
    skills: [
      { name: 'Spring Boot', usage: 'Auto-configured REST backends, profiles, and startup EnvConfigValidator' },
      { name: 'Spring MVC', usage: 'Controller routing, request validation, and structured HTTP responses' },
      { name: 'Spring Security', usage: 'Stateless JWT filters, BCrypt hashing, and @PreAuthorize role guards' },
    ],
  },
  {
    id: 'api',
    label: 'API Development',
    summary: 'Predictable REST contracts with DTO isolation, validation, and unified error handling.',
    skills: [
      { name: 'REST APIs', usage: 'Resource-oriented endpoints, status semantics, and pagination' },
      { name: 'JWT & Auth Flows', usage: 'HMAC-SHA JWTs with persisted tokenVersion revocation & Firebase Auth' },
      { name: 'Global Error Handling', usage: 'Consistent 400/401/403/409 error contracts and MockMvc tests' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Engineering',
    summary: 'Type-safe React interfaces wired cleanly to backend REST APIs and role guards.',
    skills: [
      { name: 'React.js', usage: 'Component architecture, Hooks, and role-guarded client routing' },
      { name: 'TypeScript & JS', usage: 'Strict interfaces, async API clients, and clean state transitions' },
      { name: 'HTML, CSS & Tailwind', usage: 'Responsive layouts, accessible forms, and design-token styling' },
    ],
  },
  {
    id: 'database',
    label: 'Database Engineering',
    summary: 'Normalized MySQL schemas with foreign-key constraints, indexing, and JPA/JDBC access.',
    skills: [
      { name: 'MySQL 8.0', usage: 'InnoDB relational tables, unique constraints, and referential integrity' },
      { name: 'Spring Data JPA / Hibernate', usage: 'Entity relationships, derived queries, and @Transactional boundaries' },
      { name: 'SQL & Modeling', usage: '3NF schema design, joins, aggregations, and duplicate-record prevention' },
    ],
  },
  {
    id: 'tools',
    label: 'Development Tools',
    summary: 'Build automation, API testing, containerization, and version-control discipline.',
    skills: [
      { name: 'Maven & Git/GitHub', usage: 'Dependency lifecycle, Surefire test execution, and clean branching' },
      { name: 'Postman', usage: 'Endpoint verification across Student, Recruiter, and Admin JWTs' },
      { name: 'Docker & Linux', usage: 'Containerized local backend/MySQL setups and CLI workflows' },
    ],
  },
];

interface ArchitectureLayer {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  details: string[];
  decisions: string;
}

const CAMPUSJOBS_LAYERS: ArchitectureLayer[] = [
  {
    id: 'react',
    step: '01',
    title: 'React Frontend',
    subtitle: 'Role-Guarded SPA Client',
    icon: <Code2 className="w-4 h-4 text-stream-red" aria-hidden="true" />,
    details: [
      'Separate Student, Recruiter, and Admin portal experiences guarded by RequireAuth and RequireRole.',
      'Job discovery with keyword, location, salary, work mode, and skill filters.',
      'Auth portal supporting Email/Password, Firebase Google Sign-In, and Mobile OTP.',
    ],
    decisions: 'Synchronizes client route guards with backend JWT expiry and unified 401/403 responses.',
  },
  {
    id: 'api',
    step: '02',
    title: 'REST API',
    subtitle: 'Controller & DTO Boundary',
    icon: <Server className="w-4 h-4 text-stream-red" aria-hidden="true" />,
    details: [
      'Exposes structured REST endpoints for auth, job listings, applications, resumes, and admin analytics.',
      'Enforces DTO boundaries so internal JPA entities are never leaked directly in responses.',
      'Verified with MockMvc controller tests across auth, quota, and conflict scenarios.',
    ],
    decisions: 'Uses explicit HTTP status codes including 409 Conflict when deleting jobs with active applications.',
  },
  {
    id: 'service',
    step: '03',
    title: 'Spring Boot Backend',
    subtitle: 'Service & Transactional Logic',
    icon: <Cpu className="w-4 h-4 text-stream-red" aria-hidden="true" />,
    details: [
      'Enforces @Transactional boundaries for job applications, status transitions, and recruiter pipelines.',
      'Prevents duplicate student applications and validates application deadlines.',
      'Performs %PDF- magic-byte verification (<= 5 MB) and UUID-scoped file storage for resumes.',
    ],
    decisions: 'Magic-byte inspection + UUID filenames eliminate reliance on untrusted client file extensions.',
  },
  {
    id: 'security',
    step: '04',
    title: 'Spring Security / JWT',
    subtitle: 'Stateless Auth & RBAC',
    icon: <Shield className="w-4 h-4 text-stream-red" aria-hidden="true" />,
    details: [
      'Stateless HMAC-SHA JWT filter validates signature, account enabled state, and persisted tokenVersion.',
      '@PreAuthorize method-level RBAC isolates Student, Recruiter, and Admin operations.',
      'Includes rate limiting and startup EnvConfigValidator checks.',
    ],
    decisions: 'Persisting tokenVersion enables immediate session revocation without server-side HTTP session state.',
  },
  {
    id: 'jpa',
    step: '05',
    title: 'JPA / Hibernate',
    subtitle: 'ORM & Repository Layer',
    icon: <Layers className="w-4 h-4 text-stream-red" aria-hidden="true" />,
    details: [
      'Spring Data JPA repositories manage Users, Jobs, Applications, AuditLogs, and Employer profiles.',
      'Entity mappings model normalized relationships with controlled fetching.',
      'Supports filtered queries for recruiter applicant pipelines and admin audit logs.',
    ],
    decisions: 'Repository abstractions keep persistence clean while preserving explicit SQL control where needed.',
  },
  {
    id: 'mysql',
    step: '06',
    title: 'MySQL Database',
    subtitle: 'Relational Persistence (8.0)',
    icon: <Database className="w-4 h-4 text-stream-red" aria-hidden="true" />,
    details: [
      'Normalized MySQL 8.0 InnoDB schema with primary/foreign key constraints.',
      'Stores user accounts, tokenVersion, job postings (ACTIVE, CLOSED, DRAFT), applications, and audit trails.',
      'Protects referential integrity across Student, Recruiter, and Admin workflows.',
    ],
    decisions: 'Relational constraints guarantee consistent application state transitions across concurrent requests.',
  },
];

export const DeveloperPage: React.FC<DeveloperPageProps> = ({
  onSelectProject,
  onShowToast,
  onSpiderReact,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategoryId, setActiveCategoryId] = useState<string>('java');
  const [activeLayerId, setActiveLayerId] = useState<string>('security');
  const [isFlowPlaying, setIsFlowPlaying] = useState<boolean>(true);

  const campusJobs = projects[0];
  const onlineExam = projects[1];
  const activeCategory =
    ENGINEERING_CATEGORIES.find((c) => c.id === activeCategoryId) || ENGINEERING_CATEGORIES[0];
  const activeLayer =
    CAMPUSJOBS_LAYERS.find((l) => l.id === activeLayerId) || CAMPUSJOBS_LAYERS[0];

  const scrollTo = (id: string) =>
    window.dispatchEvent(new CustomEvent('spider:navigate-section', { detail: { href: `#${id}` } }));

  return (
    <div className="pt-20 sm:pt-24">
      {/* HERO — ENGINEERING FOCUS */}
      <section
        id="engineering"
        data-spider-id="spider-engineering"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 border-b border-stream-border"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-8 space-y-5"
          >
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded bg-stream-card border border-stream-border font-mono text-xs text-stream-muted">
              <Terminal className="w-3.5 h-3.5 text-stream-red" aria-hidden="true" />
              <span>DEVELOPER MODE &bull; {personalInfo.name.toUpperCase()}</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-stream-text uppercase leading-[0.98]">
              BUILDING SYSTEMS.
              <br />
              <span className="text-stream-muted">ENGINEERING SOLUTIONS.</span>
            </h1>

            <p className="font-mono text-xs sm:text-sm text-stream-red font-semibold">
              Java Backend | Spring Boot | React | Full Stack
            </p>

            <p className="text-sm sm:text-base text-stream-muted leading-relaxed max-w-2xl">
              {personalInfo.supportingCopy} Designed around layered architecture, stateless JWT security,
              normalized relational schemas, and clean API contracts.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-stream-red hover:bg-stream-red-hover text-stream-text text-sm font-semibold transition-colors"
              >
                <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => scrollTo('architecture')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-stream-card hover:bg-stream-card-hover border border-stream-border text-stream-text text-sm font-semibold transition-colors cursor-pointer"
              >
                <Layers className="w-4 h-4 text-stream-red shrink-0" aria-hidden="true" />
                <span>Technical Overview</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-stream-surface hover:bg-stream-card border border-stream-border text-stream-text text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Explore Projects</span>
              </button>
            </div>
          </motion.div>

          {/* Minimal Monogram / Portrait Card */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="w-full max-w-[280px] rounded-2xl bg-stream-card/85 border border-stream-border p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-stream-red text-stream-text font-display font-extrabold text-sm">
                  NB
                </span>
                <span className="font-mono text-[11px] text-stream-dim">Java 17 &bull; Spring 3.x</span>
              </div>
              <div className="rounded-xl bg-stream-bg border border-stream-border pt-4 px-3 overflow-hidden">
                <img
                  src={personalInfo.images.hero}
                  alt="Nilay Bhamare"
                  width={1060}
                  height={984}
                  className="w-full h-auto max-h-[210px] object-contain object-bottom mx-auto select-none"
                />
              </div>
              <div className="space-y-1 font-mono text-[11px]">
                <p className="text-stream-text font-semibold">{personalInfo.name}</p>
                <p className="text-stream-muted">B.E. Information Technology &bull; 2027</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEVELOPER TERMINAL LAB */}
      <section id="spider-terminal" data-spider-id="spider-terminal" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 border-b border-stream-border">
        <div className="mb-5 space-y-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stream-red font-semibold block">
            Interactive Engineering Shell
          </span>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-stream-text">
            Developer Terminal
          </h2>
        </div>
        <DeveloperTerminal />
      </section>

      {/* SECTION A — INTERACTIVE ENGINEERING STACK CONSTELLATION & EXPLORER */}
      <section id="spider-constellation" data-spider-id="spider-constellation" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 border-b border-stream-border space-y-8">
        <div className="space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stream-red font-semibold block">
            Section A &bull; Interactive Technology Constellation
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-stream-text">
            Engineering Stack
          </h2>
          <p className="text-sm text-stream-muted">
            Click any technology node to highlight its architectural connections, or filter by engineering domain below.
          </p>
        </div>

        <TechConstellation />

        <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Engineering Stack Categories">
          {ENGINEERING_CATEGORIES.map((cat) => {
            const isSelected = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategoryId(cat.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-mono transition-colors cursor-pointer border focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red ${
                  isSelected
                    ? 'bg-stream-red text-stream-text border-stream-red font-semibold'
                    : 'bg-stream-card text-stream-muted hover:text-stream-text border-stream-border'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl bg-stream-card/85 border border-stream-border p-6 sm:p-8 space-y-5">
          <div className="space-y-1 border-b border-stream-border pb-4">
            <h3 className="font-display font-bold text-xl text-stream-text">{activeCategory.label}</h3>
            <p className="text-sm text-stream-muted">{activeCategory.summary}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activeCategory.skills.map((skill) => (
              <div
                key={skill.name}
                className="p-4 rounded-xl bg-stream-surface border border-stream-border space-y-2"
              >
                <p className="font-mono text-xs font-semibold text-stream-red">{skill.name}</p>
                <p className="text-xs text-stream-muted leading-relaxed">{skill.usage}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION B — CAMPUSJOBS ENGINEERING DEEP DIVE (MOST IMPORTANT) */}
      <section id="architecture" data-spider-id="spider-architecture" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 border-b border-stream-border">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stream-red font-semibold block">
              Section B &bull; Flagship System Architecture
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-stream-text">
              CampusJobs Engineering Deep Dive
            </h2>
            <p className="text-sm text-stream-muted max-w-2xl">
              {campusJobs?.approach}
            </p>
          </div>

          {campusJobs && (
            <div className="flex flex-wrap gap-2 shrink-0">
              <a
                href={campusJobs.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-stream-card hover:bg-stream-card-hover border border-stream-border text-xs font-mono text-stream-text"
              >
                <Github className="w-3.5 h-3.5 text-stream-red" aria-hidden="true" />
                <span>Nilay2214/campus-job</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
              {campusJobs.liveUrl && (
                <a
                  href={campusJobs.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-stream-red hover:bg-stream-red-hover text-xs font-mono text-stream-text"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Live App</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* Interactive Animated Architecture Diagram + Layer Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Clickable Animated Vertical Flow Diagram */}
          <div className="lg:col-span-5 rounded-2xl bg-stream-card/85 border border-stream-border p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-stream-dim">
                Click a layer to inspect
              </p>
              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsFlowPlaying((p) => !p)}
                  aria-label={isFlowPlaying ? 'Pause Flow — architecture packet animation' : 'Play Flow — architecture packet animation'}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-stream-surface hover:bg-stream-card border border-stream-border font-mono text-[10px] text-stream-muted hover:text-stream-text cursor-pointer"
                >
                  {isFlowPlaying ? <Pause className="w-3 h-3 text-stream-red" aria-hidden="true" /> : <Play className="w-3 h-3 text-stream-red" aria-hidden="true" />}
                  <span>{isFlowPlaying ? 'Pause Flow' : 'Play Flow'}</span>
                </button>
              )}
            </div>
            <div className="flex flex-col">
              {CAMPUSJOBS_LAYERS.map((layer, idx) => {
                const isSelected = layer.id === activeLayer.id;
                return (
                  <React.Fragment key={layer.id}>
                    <motion.button
                      type="button"
                      onClick={() => {
                        setActiveLayerId(layer.id);
                        onSpiderReact?.(
                          'spider-architecture',
                          `${layer.title}: ${layer.decisions}`,
                          layer.id === 'mysql' ? 'Landing' : 'Pointing'
                        );
                      }}
                      whileHover={prefersReducedMotion ? undefined : { x: 3 }}
                      className={`w-full min-h-[68px] text-left p-3 sm:p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-stream-red ${
                        isSelected
                          ? 'bg-stream-surface border-stream-red shadow-[0_0_20px_rgba(229,9,20,0.14)]'
                          : 'bg-stream-bg/80 border-stream-border hover:border-stream-muted/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-stream-red/15 border-stream-red/50'
                              : 'bg-stream-card border-stream-border'
                          }`}
                        >
                          {layer.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-display font-bold text-stream-text leading-snug">
                            {layer.title}
                          </p>
                          <p className="text-[11px] font-mono text-stream-muted leading-snug">
                            {layer.subtitle}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-[11px] shrink-0 ${
                          isSelected ? 'text-stream-red font-semibold' : 'text-stream-dim'
                        }`}
                      >
                        {layer.step}
                      </span>
                    </motion.button>
                    {idx < CAMPUSJOBS_LAYERS.length - 1 && (
                      <div className="relative flex flex-col items-center py-0.5" aria-hidden="true">
                        <span
                          className={`w-px h-4 ${
                            isSelected ? 'bg-stream-red/70' : 'bg-stream-border'
                          }`}
                        />
                        {isFlowPlaying && !prefersReducedMotion && (
                          <motion.span
                            animate={{ y: [0, 12], opacity: [0, 1, 0] }}
                            transition={{
                              duration: 1.1,
                              repeat: Infinity,
                              delay: idx * 0.18,
                              ease: 'linear',
                            }}
                            className="absolute top-0.5 w-1.5 h-1.5 rounded-full bg-stream-red shadow-[0_0_6px_rgba(229,9,20,0.8)]"
                          />
                        )}
                        <ArrowDown
                          className={`w-3 h-3 ${
                            isSelected ? 'text-stream-red' : 'text-stream-dim'
                          }`}
                        />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Right: Active Layer Details + Screenshots */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              key={activeLayer.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-stream-card/90 border border-stream-border p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-stream-border pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-stream-surface border border-stream-border flex items-center justify-center">
                    {activeLayer.icon}
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-stream-red block">
                      Layer {activeLayer.step}
                    </span>
                    <h3 className="font-display font-bold text-xl text-stream-text">{activeLayer.title}</h3>
                  </div>
                </div>
                <span className="font-mono text-xs text-stream-muted">{activeLayer.subtitle}</span>
              </div>

              <ul className="space-y-2.5">
                {activeLayer.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-xs sm:text-sm text-stream-text/90">
                    <CheckCircle2 className="w-4 h-4 text-stream-red shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="p-4 rounded-xl bg-stream-surface border border-stream-border">
                <span className="font-mono text-[10px] uppercase tracking-widest text-stream-dim block mb-1">
                  Technology Decision
                </span>
                <p className="text-xs text-stream-muted leading-relaxed">{activeLayer.decisions}</p>
              </div>
            </motion.div>

            {/* Genuine Screenshots */}
            {campusJobs?.previewImages && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {campusJobs.previewImages.map((img) => (
                  <figure
                    key={img.src}
                    className="rounded-xl overflow-hidden bg-stream-card border border-stream-border"
                  >
                    <div className="aspect-video bg-stream-bg overflow-hidden">
                      <img
                        src={img.src}
                        alt={img.alt}
                        width={16}
                        height={9}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="px-3.5 py-2.5 text-[11px] font-mono text-stream-muted border-t border-stream-border">
                      {img.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Role Workflows Summary */}
        {campusJobs && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            {campusJobs.workflows.map((wf) => (
              <div key={wf.actor} className="p-5 rounded-xl bg-stream-surface/85 border border-stream-border space-y-3">
                <h3 className="font-display font-bold text-base text-stream-text border-b border-stream-border pb-2">
                  {wf.actor}
                </h3>
                <ul className="space-y-1.5 text-xs text-stream-muted">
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
        )}
      </section>

      {/* SECTION C — CODE AND DEVELOPMENT (GITHUB REPOS + CODE SHOWCASE) */}
      <section id="github" data-spider-id="spider-github" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 border-b border-stream-border space-y-8">
        <div className="space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stream-red font-semibold block">
            Section C &bull; Source Repositories &amp; Implementation
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-stream-text">
            Code &amp; Development
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="p-6 rounded-xl bg-stream-card/85 border border-stream-border hover:border-stream-red/60 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-stream-red font-semibold">{proj.repoName}</span>
                  <span className="font-mono text-[11px] text-stream-dim">{proj.category}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-stream-text">{proj.title}</h3>
                <p className="text-xs sm:text-sm text-stream-muted leading-relaxed">{proj.myContribution}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stream-border">
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-stream-text hover:text-stream-red transition-colors"
                >
                  <Github className="w-4 h-4 text-stream-red" aria-hidden="true" />
                  <span>Open Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectProject(proj)}
                  className="px-3.5 py-1.5 rounded bg-stream-surface hover:bg-stream-red border border-stream-border text-xs font-mono text-stream-text transition-colors cursor-pointer"
                >
                  Full Case Study
                </button>
              </div>
            </div>
          ))}
        </div>

        <div id="spider-code" data-spider-id="spider-code">
          <CodeShowcase />
        </div>
      </section>

      {/* SECTION D — ONLINE EXAMINATION SYSTEM CASE STUDY */}
      {onlineExam && (
        <section id="projects" data-spider-id="spider-projects" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 border-b border-stream-border">
          <div className="mb-8 space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stream-red font-semibold block">
              Section D &bull; Core Java Case Study
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-stream-text">
              {onlineExam.title}
            </h2>
            <p className="text-sm text-stream-muted max-w-2xl">{onlineExam.tagline}</p>
          </div>

          <div className="rounded-2xl bg-stream-card/85 border border-stream-border p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-stream-dim">
                  DAO &amp; JDBC Architecture Flow
                </span>
                <ol className="space-y-2.5">
                  {onlineExam.architectureFlow.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-xs sm:text-sm text-stream-text/90">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-stream-surface border border-stream-border font-mono text-[10px] text-stream-red shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {onlineExam.workflows.map((wf) => (
                  <div key={wf.actor} className="p-4 rounded-xl bg-stream-surface border border-stream-border space-y-2">
                    <h3 className="font-display font-bold text-sm text-stream-text">{wf.actor}</h3>
                    <ul className="space-y-1.5 text-xs text-stream-muted">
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
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stream-border">
              <div className="flex flex-wrap gap-2">
                {onlineExam.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded bg-stream-bg border border-stream-border text-[11px] font-mono text-stream-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProject(onlineExam)}
                  className="px-4 py-2 rounded-md bg-stream-red hover:bg-stream-red-hover text-xs font-semibold text-stream-text transition-colors cursor-pointer"
                >
                  Inspect Case Study
                </button>
                <a
                  href={onlineExam.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-stream-surface border border-stream-border text-xs font-semibold text-stream-text"
                >
                  <Github className="w-3.5 h-3.5 text-stream-red" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION E — TECHNICAL JOURNEY */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 border-b border-stream-border">
        <div className="mb-8 space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-stream-red font-semibold block">
            Section E &bull; Engineering Progression
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-stream-text">
            Technical Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {education[0] && (
            <div className="p-6 rounded-xl bg-stream-card/85 border border-stream-border space-y-2.5">
              <span className="font-mono text-[11px] text-stream-red">{education[0].period}</span>
              <h3 className="font-display font-bold text-lg text-stream-text">{education[0].degree}</h3>
              <p className="text-xs font-mono text-stream-muted">{education[0].institution}</p>
              <p className="text-xs text-stream-muted leading-relaxed">
                Foundations in Data Structures, Algorithms, OOP, DBMS, Operating Systems, and Computer Networks.
              </p>
            </div>
          )}

          {experiences[0] && (
            <div className="p-6 rounded-xl bg-stream-card/85 border border-stream-border space-y-2.5">
              <span className="font-mono text-[11px] text-stream-red">{experiences[0].period}</span>
              <h3 className="font-display font-bold text-lg text-stream-text">{experiences[0].company}</h3>
              <p className="text-xs font-mono text-stream-muted">{experiences[0].type}</p>
              <p className="text-xs text-stream-muted leading-relaxed">
                Intensive full-stack Java training across Core Java, Spring Boot, Hibernate, MySQL, REST APIs, and React.
              </p>
            </div>
          )}

          {codingProfiles[0] && (
            <div className="p-6 rounded-xl bg-stream-card/85 border border-stream-border space-y-2.5">
              <span className="font-mono text-[11px] text-stream-red">DSA &amp; Problem Solving</span>
              <h3 className="font-display font-bold text-lg text-stream-text">LeetCode (Java)</h3>
              <p className="text-xs font-mono text-stream-muted">@{codingProfiles[0].handle}</p>
              <p className="text-xs text-stream-muted leading-relaxed">
                {codingProfiles[0].verifiedDetails}
              </p>
              <a
                href={codingProfiles[0].profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono text-stream-red hover:underline pt-1"
              >
                <span>View Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* CONTACT */}
      <ContactPanel onShowToast={onShowToast} />
    </div>
  );
};
