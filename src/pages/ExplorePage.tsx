import React from 'react';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { FeaturedHero } from '../components/streaming/FeaturedHero';
import { TechMarquee } from '../components/streaming/TechMarquee';
import { ContinueExploringShelf } from '../components/streaming/ContinueExploringShelf';
import { ContentShelf } from '../components/streaming/ContentShelf';
import { ProjectPosterCard } from '../components/streaming/ProjectPosterCard';
import { SkillCategoryRow } from '../components/streaming/SkillCategoryRow';
import { JourneyShelf } from '../components/streaming/JourneyShelf';
import { CodeShowcase } from '../components/streaming/CodeShowcase';
import { About } from '../components/sections/About';
import { ContactPanel } from '../components/streaming/ContactPanel';
import { ProjectCaseStudy } from '../types/portfolio';
import { projects } from '../data/portfolioData';

interface ExplorePageProps {
  onOpenResume: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onShowToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

export const ExplorePage: React.FC<ExplorePageProps> = ({
  onOpenResume,
  onSelectProject,
  onShowToast,
}) => {
  return (
    <>
      <div id="spider-hero" data-spider-id="spider-hero">
        <FeaturedHero onOpenResume={onOpenResume} />
      </div>

      <div id="spider-tech-marquee" data-spider-id="spider-tech-marquee">
        <TechMarquee />
      </div>

      <ContinueExploringShelf
        profile="explore"
        onOpenResume={onOpenResume}
        onSelectProject={onSelectProject}
      />

      <div id="spider-featured-originals" data-spider-id="spider-featured-originals">
        <ErrorBoundary fallbackTitle="Projects Shelf Error">
          <ContentShelf
            id="projects"
            rowLabel="Featured Originals"
            title="Project Universe"
            subtitle="Original full-stack and Core Java engineering systems. Select any title to inspect architecture and workflows."
          >
            {projects.map((project, idx) => (
              <ProjectPosterCard
                key={project.id}
                project={project}
                isFeatured={idx === 0}
                onSelect={onSelectProject}
              />
            ))}
          </ContentShelf>
        </ErrorBoundary>
      </div>

      <div data-spider-id="spider-skills">
        <ErrorBoundary fallbackTitle="Tech Stack Error">
          <SkillCategoryRow />
        </ErrorBoundary>
      </div>

      <div id="spider-journey" data-spider-id="spider-journey">
        <ErrorBoundary fallbackTitle="Journey Shelf Error">
          <JourneyShelf />
        </ErrorBoundary>
      </div>

      <div data-spider-id="spider-code">
        <ErrorBoundary fallbackTitle="Code Showcase Error">
          <CodeShowcase />
        </ErrorBoundary>
      </div>

      <ErrorBoundary fallbackTitle="About Section Error">
        <div data-spider-id="spider-about">
          <About />
        </div>
      </ErrorBoundary>

      <ErrorBoundary fallbackTitle="Contact Panel Error">
        <ContactPanel onShowToast={onShowToast} />
      </ErrorBoundary>
    </>
  );
};
