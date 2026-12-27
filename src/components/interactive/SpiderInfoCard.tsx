import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Download, FileText, X } from 'lucide-react';
import { ViewerProfile } from '../../types/profile';
import { projects } from '../../data/portfolioData';
import { ProjectCaseStudy } from '../../types/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface InfoCardContent {
  title: string;
  subtitle?: string;
  description: string;
  primaryAction?: { label: string; kind: 'campusjobs' | 'online-exam' | 'view-resume' };
  secondaryAction?: { label: string; kind: 'download-resume' };
}

const INFO_CARDS: Record<string, InfoCardContent> = {
  'spider-hero': {
    title: 'NILAY BHAMARE',
    subtitle: 'Java Backend & Full Stack Developer',
    description:
      'Information Technology engineering student at Zeal College of Engineering, graduating in 2027.',
  },
  'spider-skills': {
    title: 'TECHNICAL TOOLKIT',
    description:
      'Java, Spring Boot, Spring Security, REST APIs, React, JavaScript, TypeScript and MySQL, along with Git, Maven and Postman.',
  },
  'spider-campusjobs': {
    title: 'CAMPUSJOBS',
    description:
      'A full-stack placement and recruitment platform built using React, Java, Spring Boot and MySQL.',
    primaryAction: { label: 'Explore CampusJobs', kind: 'campusjobs' },
  },
  'spider-online-exam': {
    title: 'ONLINE EXAMINATION SYSTEM',
    description: 'A Java, JDBC and MySQL-based examination application.',
    primaryAction: { label: 'Explore Project', kind: 'online-exam' },
  },
  'spider-education': {
    title: 'EDUCATION & TRAINING',
    description:
      'Zeal College of Engineering — Information Technology — 2023–2027. Kiran Academy — Full Stack Web Development training.',
  },
  'spider-resume': {
    title: "VIEW NILAY'S RESUME",
    description: "Explore the candidate's education, technical skills and projects.",
    primaryAction: { label: 'View Resume', kind: 'view-resume' },
    secondaryAction: { label: 'Download Resume', kind: 'download-resume' },
  },
  'spider-terminal': {
    title: 'DEVELOPER WORKSPACE',
    description: 'Explore interactive developer commands and project information.',
  },
  'spider-constellation': {
    title: 'ENGINEERING STACK',
    description: "Explore the technologies used across Nilay's projects.",
  },
  'spider-architecture': {
    title: 'SYSTEM ARCHITECTURE',
    description:
      'React frontend, REST API, Spring Boot backend, Spring Security/JWT, JPA/Hibernate and MySQL.',
  },
  'spider-featured-originals': {
    title: 'PROJECT UNIVERSE',
    description: "Explore Nilay's featured software projects.",
  },
  'spider-tech-marquee': {
    title: 'TECHNOLOGY STACK',
    description: 'Discover the technologies used across the portfolio.',
  },
  'spider-journey': {
    title: 'DEVELOPER JOURNEY',
    description: 'Explore education, technical training and project development.',
  },
  'spider-continue-exploring': {
    title: 'CONTINUE EXPLORING',
    description: 'Jump into projects, engineering details, education and resume highlights.',
  },
  'spider-projects': {
    title: 'PROJECT CASE STUDIES',
    description: 'Explore CampusJobs and the Online Examination System, including their implementation details.',
  },
  'spider-code': {
    title: 'BEHIND THE CODE',
    description: 'Inspect selected Java, Spring Boot, SQL and frontend implementation examples.',
  },
  'spider-contact': {
    title: 'LET’S CONNECT',
    description: 'Reach out about Java backend, Spring Boot or full-stack developer opportunities.',
  },
  'spider-about': {
    title: 'ABOUT NILAY',
    description: 'A 2027 Information Technology engineering student focused on building practical software.',
  },
  'spider-github': {
    title: 'SOURCE REPOSITORIES',
    description: 'Explore project repositories and implementation work on GitHub.',
  },
  'spider-engineering': {
    title: 'ENGINEERING OVERVIEW',
    description: 'Explore the technical architecture, developer terminal and engineering projects.',
  },
};

interface SpiderInfoCardProps {
  targetId: string | null;
  profile: ViewerProfile;
  onDismiss: () => void;
  onOpenResume: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const SpiderInfoCard: React.FC<SpiderInfoCardProps> = ({
  targetId,
  onDismiss,
  onOpenResume,
  onSelectProject,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const card = targetId ? INFO_CARDS[targetId] : null;

  useEffect(() => {
    if (!card || !targetId) return;
    window.dispatchEvent(
      new CustomEvent('spider:lifecycle', {
        detail: { event: 'informationCardShown', targetId, ts: Math.round(performance.now()) },
      })
    );
  }, [card, targetId]);

  const handleAction = (kind: 'campusjobs' | 'online-exam' | 'view-resume' | 'download-resume') => {
    if (kind === 'campusjobs') {
      const p = projects.find((item) => item.id === 'campusjobs');
      if (p) onSelectProject(p);
    } else if (kind === 'online-exam') {
      const p = projects.find((item) => item.id === 'online-exam');
      if (p) onSelectProject(p);
    } else if (kind === 'view-resume') {
      onOpenResume();
    } else if (kind === 'download-resume') {
      const a = document.createElement('a');
      a.href = '/resume.pdf';
      a.download = 'Nilay_Bhamare_Resume.pdf';
      a.click();
    }
  };

  return (
    <AnimatePresence>
      {card && (
        <motion.aside
          key="spider-info-card"
          aria-label={card.title}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:w-[340px] z-40 rounded-xl bg-stream-surface/95 backdrop-blur-md border border-stream-border shadow-[0_20px_50px_-12px_rgba(3,8,18,0.85)] overflow-hidden"
        >
          <div className="h-[2px] w-full bg-gradient-to-r from-stream-red via-stream-red-hover to-stream-blue-highlight" aria-hidden="true" />
          <div className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] tracking-widest uppercase text-stream-red-hover font-semibold">
                  {card.title}
                </p>
                {card.subtitle && (
                  <p className="text-xs font-semibold text-stream-text mt-0.5">{card.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Close contextual card"
                className="p-1 rounded-md text-stream-muted hover:text-stream-text hover:bg-stream-card transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-xs leading-relaxed text-stream-muted mt-2">{card.description}</p>

            {(card.primaryAction || card.secondaryAction) && (
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                {card.primaryAction && (
                  <button
                    type="button"
                    onClick={() => handleAction(card.primaryAction!.kind)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stream-red hover:bg-stream-red-hover text-stream-text text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    {card.primaryAction.kind === 'view-resume' && (
                      <FileText className="w-3 h-3" aria-hidden="true" />
                    )}
                    <span>{card.primaryAction.label}</span>
                    {card.primaryAction.kind !== 'view-resume' && (
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    )}
                  </button>
                )}
                {card.secondaryAction && (
                  <button
                    type="button"
                    onClick={() => handleAction(card.secondaryAction!.kind)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stream-card hover:bg-stream-card-hover border border-stream-border text-stream-text text-[11px] font-medium transition-colors cursor-pointer"
                  >
                    <Download className="w-3 h-3 text-stream-blue-highlight" aria-hidden="true" />
                    <span>{card.secondaryAction.label}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
