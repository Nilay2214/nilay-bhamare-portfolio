import React from 'react';
import { ContentShelf } from './ContentShelf';
import { ViewerProfile } from '../../types/profile';
import { FileText, Layers, GraduationCap, Mail, Terminal, ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/portfolioData';
import { ProjectCaseStudy } from '../../types/portfolio';

interface ContinueExploringShelfProps {
  profile: ViewerProfile;
  onOpenResume: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

interface QuickCard {
  id: string;
  tag: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  action: () => void;
}

export const ContinueExploringShelf: React.FC<ContinueExploringShelfProps> = ({
  profile,
  onOpenResume,
  onSelectProject,
}) => {
  const campusJobs = projects[0];
  const scrollTo = (id: string) =>
    window.dispatchEvent(new CustomEvent('spider:navigate-section', { detail: { href: `#${id}` } }));

  const recruiterCards: QuickCard[] = [
    {
      id: 'resume',
      tag: 'Recruiter Priority',
      title: 'Verified Resume (PDF)',
      desc: 'View and download Nilay Bhamare’s 2027 pass-out Software Developer resume.',
      icon: <FileText className="w-4 h-4 text-stream-red" />,
      action: onOpenResume,
    },
    {
      id: 'campusjobs',
      tag: 'Flagship Build',
      title: 'CampusJobs Case Study',
      desc: 'Full-stack placement SaaS built with Java 17, Spring Boot, Spring Security & React.',
      icon: <Layers className="w-4 h-4 text-stream-red" />,
      action: () => campusJobs && onSelectProject(campusJobs),
    },
    {
      id: 'journey',
      tag: 'Background',
      title: 'Kiran Academy & Zeal College',
      desc: '6-month Full-Stack Java program and B.E. Information Technology (2023–2027).',
      icon: <GraduationCap className="w-4 h-4 text-stream-red" />,
      action: () => scrollTo(profile === 'recruiter' ? 'spider-education' : 'journey'),
    },
    {
      id: 'contact',
      tag: 'Direct Inquiry',
      title: 'Contact & Social Links',
      desc: 'Reach out directly via nilaybhamareclg@gmail.com, LinkedIn, or GitHub.',
      icon: <Mail className="w-4 h-4 text-stream-red" />,
      action: () => scrollTo('contact'),
    },
  ];

  const developerCards: QuickCard[] = [
    {
      id: 'arch',
      tag: 'Architecture',
      title: 'CampusJobs System Design',
      desc: 'Stateless JWT tokenVersion revocation, @PreAuthorize RBAC & MySQL 8.0 persistence.',
      icon: <Layers className="w-4 h-4 text-stream-red" />,
      action: () => campusJobs && onSelectProject(campusJobs),
    },
    {
      id: 'code',
      tag: 'Source Highlights',
      title: 'Behind the Code',
      desc: 'Inspect JwtAuthenticationFilter, RFC-7807 GlobalExceptionHandler & JDBC DAOs.',
      icon: <Terminal className="w-4 h-4 text-stream-red" />,
      action: () => scrollTo('code'),
    },
    {
      id: 'skills',
      tag: 'Backend Stack',
      title: 'Java, Spring Boot & MySQL',
      desc: 'Core Java, Spring Security, Hibernate/JPA, REST APIs & React TypeScript.',
      icon: <Terminal className="w-4 h-4 text-stream-red" />,
      action: () => scrollTo('spider-constellation'),
    },
    {
      id: 'resume',
      tag: 'Credentials',
      title: 'Resume & GitHub Catalog',
      desc: 'Open full resume PDF or inspect public repositories on GitHub.',
      icon: <FileText className="w-4 h-4 text-stream-red" />,
      action: onOpenResume,
    },
  ];

  const cards =
    profile === 'recruiter'
      ? recruiterCards
      : profile === 'developer'
      ? developerCards
      : [recruiterCards[0], developerCards[0], developerCards[1], recruiterCards[2]];

  const subtitle =
    profile === 'recruiter'
      ? 'Curated for Recruiter evaluation — resume, flagship full-stack work, education, and direct contact.'
      : profile === 'developer'
      ? 'Curated for Engineers — Spring Boot architecture, security filters, REST contracts, and DAO code.'
      : 'Quick-jump highlights across projects, backend architecture, experience, and resume.';

  return (
    <div data-spider-id="spider-continue-exploring">
    <ContentShelf
      id="continue-exploring"
      rowLabel="Continue Exploring"
      title={
        profile === 'recruiter'
          ? 'Recruiter Fast-Track'
          : profile === 'developer'
          ? 'Engineering Deep Dive'
          : 'Continue Exploring'
      }
      subtitle={subtitle}
    >
      {cards.map((card) => (
        <button
          key={card.id}
          type="button"
          onClick={card.action}
          className="snap-start shrink-0 w-[78vw] sm:w-[300px] text-left p-5 rounded-xl bg-stream-card border border-stream-border hover:border-stream-red flex flex-col justify-between space-y-4 transition-all duration-200 cursor-pointer group"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-stream-surface border border-stream-border">
                {card.icon}
              </div>
              <ArrowUpRight className="w-4 h-4 text-stream-dim group-hover:text-stream-red transition-colors" />
            </div>
            <span className="font-mono text-[10px] text-stream-red uppercase tracking-widest block">
              {card.tag}
            </span>
            <h3 className="text-base font-display font-bold text-stream-text">{card.title}</h3>
          </div>
          <p className="text-xs text-stream-muted leading-relaxed">{card.desc}</p>
        </button>
      ))}
    </ContentShelf>
    </div>
  );
};
