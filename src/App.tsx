import React, { useState, useEffect, Suspense, lazy } from 'react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { SkipToContent } from './components/common/SkipToContent';
import { CustomCursor } from './components/common/CustomCursor';
import { ScrollProgress } from './components/common/ScrollProgress';
import { OpeningScene } from './components/interactive/OpeningScene';
import { SoundProvider } from './context/SoundContext';
import { RecruiterProvider } from './context/RecruiterContext';
import { CanvasBackground } from './components/layout/CanvasBackground';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { SkillsMatrix } from './components/sections/SkillsMatrix';
import { Projects } from './components/sections/Projects';
import { BehindTheCode } from './components/sections/BehindTheCode';
import { CodingStats } from './components/sections/CodingStats';
import { Experience } from './components/sections/Experience';
import { FinalScene } from './components/sections/FinalScene';
import { Toast, ToastType } from './components/ui/Toast';
import { NotFound } from './components/common/NotFound';
import { ProjectCaseStudy } from './types/portfolio';
import { projects } from './data/portfolioData';

// Code-split interactive modals to reduce initial critical JS payload
const RecruiterFastTrack = lazy(() =>
  import('./components/sections/RecruiterFastTrack').then((m) => ({ default: m.RecruiterFastTrack }))
);
const TerminalModal = lazy(() =>
  import('./components/interactive/TerminalModal').then((m) => ({ default: m.TerminalModal }))
);
const ResumeViewerModal = lazy(() =>
  import('./components/interactive/ResumeViewerModal').then((m) => ({ default: m.ResumeViewerModal }))
);
const ProjectDetailModal = lazy(() =>
  import('./components/sections/ProjectDetailModal').then((m) => ({ default: m.ProjectDetailModal }))
);

const isCustomPath = (): boolean => {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname;
  return path !== '/' && path !== '' && path !== '/index.html';
};

export const App: React.FC = () => {
  // 404 Route state
  const [isNotFound, setIsNotFound] = useState<boolean>(isCustomPath);

  // Modal states
  const [isTerminalOpen, setIsTerminalOpen] = useState<boolean>(false);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [isOpeningDone, setIsOpeningDone] = useState<boolean>(false);

  useEffect(() => {
    const handlePopState = () => {
      setIsNotFound(isCustomPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Toast state
  const [toast, setToast] = useState<{ isOpen: boolean; message: string; type: ToastType }>({
    isOpen: false,
    message: '',
    type: 'info',
  });

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ isOpen: true, message, type });
  };

  const handleSelectProjectId = (projectId: string) => {
    const proj = projects.find((p) => p.id === projectId);
    if (proj) {
      setSelectedProject(proj);
    }
  };

  if (isNotFound) {
    return (
      <NotFound
        onReturnHome={() => {
          window.history.pushState({}, '', '/');
          setIsNotFound(false);
        }}
      />
    );
  }

  return (
    <ErrorBoundary fallbackTitle="Portfolio Application Error">
      <SoundProvider>
        <RecruiterProvider>
          {/* Subtle Story Scroll Progress */}
          <ScrollProgress />

          {/* Opening Cinematic Initialization (1-2s) */}
          {!isOpeningDone && <OpeningScene onComplete={() => setIsOpeningDone(true)} />}

          {/* Desktop Precision Custom Cursor */}
          <CustomCursor />

          <div className="relative min-h-screen bg-obsidian text-warm-white flex flex-col font-sans selection:bg-accent-blue/30 selection:text-warm-white">
            {/* Accessible Skip Link */}
            <SkipToContent />

            {/* Atmosphere & Film Grain Overlay */}
            <CanvasBackground />

            {/* Minimalist Editorial Sticky Navigation */}
            <Navbar
              onOpenTerminal={() => setIsTerminalOpen(true)}
              onOpenResume={() => setIsResumeOpen(true)}
            />

            {/* Narrative Film Chapter Flow */}
            <main id="main-content" className="flex-1 z-10">
              {/* Scene 00: Opening Hero Scene */}
              <Hero
                onOpenTerminal={() => setIsTerminalOpen(true)}
                onOpenResume={() => setIsResumeOpen(true)}
              />

              {/* Scene 01: IDENTITY — WHO AM I? */}
              <ErrorBoundary fallbackTitle="Identity Scene Error">
                <About />
              </ErrorBoundary>

              {/* Scene 02: CRAFT — THE CRAFT */}
              <ErrorBoundary fallbackTitle="Craft Scene Error">
                <SkillsMatrix />
              </ErrorBoundary>

              {/* Scene 03: BUILD — WHAT I BUILD */}
              <ErrorBoundary fallbackTitle="Build Scene Error">
                <Projects onSelectProject={(project) => setSelectedProject(project)} />
              </ErrorBoundary>

              {/* Scene 04: CODE — BEHIND THE CODE */}
              <ErrorBoundary fallbackTitle="Behind the Code Scene Error">
                <BehindTheCode />
              </ErrorBoundary>

              {/* Scene 05: GRIND — THE GRIND */}
              <ErrorBoundary fallbackTitle="Grind Scene Error">
                <CodingStats />
              </ErrorBoundary>

              {/* Scene 06 & 07: JOURNEY & FOUNDATIONS */}
              <ErrorBoundary fallbackTitle="Journey Scene Error">
                <Experience />
              </ErrorBoundary>

              {/* Scene 08: FINAL SCENE — THE STORY ISN'T OVER */}
              <ErrorBoundary fallbackTitle="Final Scene Error">
                <FinalScene onShowToast={showToast} />
              </ErrorBoundary>
            </main>

            {/* Minimal Footer */}
            <Footer />

            {/* Global Interactive Modals (Code-Split / Lazy Loaded) */}
            <Suspense fallback={null}>
              <RecruiterFastTrack
                onOpenResume={() => setIsResumeOpen(true)}
                onSelectProject={handleSelectProjectId}
              />

              <TerminalModal
                isOpen={isTerminalOpen}
                onClose={() => setIsTerminalOpen(false)}
                onOpenResume={() => {
                  setIsTerminalOpen(false);
                  setIsResumeOpen(true);
                }}
              />

              <ResumeViewerModal
                isOpen={isResumeOpen}
                onClose={() => setIsResumeOpen(false)}
              />

              <ProjectDetailModal
                project={selectedProject}
                isOpen={selectedProject !== null}
                onClose={() => setSelectedProject(null)}
              />
            </Suspense>

            {/* Feedback Toast */}
            <Toast
              isOpen={toast.isOpen}
              message={toast.message}
              type={toast.type}
              onClose={() => setToast((prev) => ({ ...prev, isOpen: false }))}
            />
          </div>
        </RecruiterProvider>
      </SoundProvider>
    </ErrorBoundary>
  );
};

export default App;
