import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { SkipToContent } from './components/common/SkipToContent';
import { ScrollProgress } from './components/common/ScrollProgress';
import { CanvasBackground } from './components/layout/CanvasBackground';
import { Footer } from './components/layout/Footer';
import { StreamingNavbar } from './components/streaming/StreamingNavbar';
import { CinematicIntro } from './components/streaming/CinematicIntro';
import { Toast, ToastType } from './components/ui/Toast';
import { NotFound } from './components/common/NotFound';
import { CommandPalette } from './components/interactive/CommandPalette';
import { SpiderInfoCard } from './components/interactive/SpiderInfoCard';
import { RecruiterPage } from './pages/RecruiterPage';
import { DeveloperPage } from './pages/DeveloperPage';
import { ExplorePage } from './pages/ExplorePage';
import { ProjectCaseStudy } from './types/portfolio';
import { ViewerProfile, profileToRoute, routeToProfile } from './types/profile';
import {
  useAppRoute,
  getSavedProfile,
  hasSeenIntro,
  markIntroSeen,
} from './hooks/useAppRoute';
import { useReducedMotion } from './hooks/useReducedMotion';

const ResumeViewerModal = lazy(() =>
  import('./components/interactive/ResumeViewerModal').then((m) => ({ default: m.ResumeViewerModal }))
);
const ProjectDetailOverlay = lazy(() =>
  import('./components/streaming/ProjectDetailOverlay').then((m) => ({ default: m.ProjectDetailOverlay }))
);
const SpiderTestPage = lazy(() =>
  import('./pages/SpiderTestPage').then((m) => ({ default: m.SpiderTestPage }))
);
const SpiderManScene = lazy(() =>
  import('./components/interactive/SpiderManScene').then((m) => ({ default: m.SpiderManScene }))
);

const ROUTE_SEO: Record<string, { title: string; description: string; path: string }> = {
  '/profiles': {
    title: "Select Profile | Nilay Originals — Nilay Bhamare",
    description: "Choose your viewing experience: Recruiter Overview, Developer Engineering Deep Dive, or Complete Portfolio.",
    path: '/profiles',
  },
  '/recruiter': {
    title: "Recruiter Overview | Nilay Bhamare — Java Backend & Full Stack Developer",
    description: "Recruiter-focused overview of Nilay Bhamare (B.E. IT 2027): Java, Spring Boot, Spring Security, React, MySQL, CampusJobs, and direct PDF resume.",
    path: '/recruiter',
  },
  '/developer': {
    title: "Developer Engineering | Nilay Bhamare — Systems & Architecture",
    description: "Interactive engineering deep dive into CampusJobs Spring Boot + JWT architecture, Core Java JDBC DAO patterns, and backend system design by Nilay Bhamare.",
    path: '/developer',
  },
  '/explore': {
    title: "Nilay Bhamare | Software Developer — Java, Spring Boot & React",
    description: "Complete Nilay Originals portfolio: featured projects, Java & Spring Boot stack, engineering journey, source code showcase, and contact.",
    path: '/explore',
  },
};

export const App: React.FC = () => {
  const { resolved, navigate, navigateToProfile } = useAppRoute();
  const prefersReducedMotion = useReducedMotion();
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [toast, setToast] = useState<{ isOpen: boolean; message: string; type: ToastType }>({
    isOpen: false,
    message: '',
    type: 'info',
  });

  const currentRoute = resolved.kind === 'route' ? resolved.route : profileToRoute(getSavedProfile());
  const activeProfile: ViewerProfile = routeToProfile(currentRoute) ?? getSavedProfile();
  const [spiderReaction, setSpiderReaction] = useState<{
    profile: ViewerProfile;
    targetId: string;
    targetPose: 'Idle' | 'Greeting' | 'Pointing' | 'Sitting' | 'Landing';
    travelMode: 'entry' | 'swing' | 'jump';
  } | null>(null);

  const spiderState =
    spiderReaction && spiderReaction.profile === activeProfile
      ? spiderReaction
      : {
          targetId: activeProfile === 'developer' ? 'spider-engineering' : 'spider-hero',
          targetPose: 'Idle' as const,
          travelMode: 'entry' as const,
        };
  const [activeInfoCard, setActiveInfoCard] = useState<{ profile: ViewerProfile; targetId: string } | null>(null);
  const visibleInfoTargetId =
    activeInfoCard && activeInfoCard.profile === activeProfile ? activeInfoCard.targetId : null;

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const handleNavigateSection = (hashOrId: string, options?: { updateHistory?: boolean }) => {
    const hash = hashOrId.startsWith('#') ? hashOrId : `#${hashOrId}`;
    const routeTargets: Record<ViewerProfile, Record<string, { id: string; pose: 'Idle' | 'Pointing' | 'Sitting' }>> = {
      explore: {
        '#hero': { id: 'spider-hero', pose: 'Idle' },
        '#continue-exploring': { id: 'spider-continue-exploring', pose: 'Pointing' },
        '#projects': { id: 'spider-featured-originals', pose: 'Sitting' },
        '#skills': { id: 'spider-skills', pose: 'Pointing' },
        '#journey': { id: 'spider-journey', pose: 'Pointing' },
        '#contact': { id: 'spider-contact', pose: 'Idle' },
        '#about': { id: 'spider-about', pose: 'Pointing' },
        '#code': { id: 'spider-code', pose: 'Pointing' },
      },
      recruiter: {
        '#overview': { id: 'spider-hero', pose: 'Idle' },
        '#skills': { id: 'spider-skills', pose: 'Pointing' },
        '#projects': { id: 'spider-projects', pose: 'Sitting' },
        '#resume': { id: 'spider-resume', pose: 'Pointing' },
        '#contact': { id: 'spider-contact', pose: 'Idle' },
        '#spider-education': { id: 'spider-education', pose: 'Pointing' },
      },
      developer: {
        '#engineering': { id: 'spider-engineering', pose: 'Idle' },
        '#architecture': { id: 'spider-architecture', pose: 'Pointing' },
        '#projects': { id: 'spider-projects', pose: 'Sitting' },
        '#github': { id: 'spider-github', pose: 'Pointing' },
        '#contact': { id: 'spider-contact', pose: 'Idle' },
        '#terminal': { id: 'spider-terminal', pose: 'Pointing' },
        '#constellation': { id: 'spider-constellation', pose: 'Pointing' },
        '#spider-constellation': { id: 'spider-constellation', pose: 'Pointing' },
        '#code': { id: 'spider-code', pose: 'Pointing' },
      },
    };

    const match = routeTargets[activeProfile][hash];
    const section =
      document.querySelector(hash) ||
      (match ? document.querySelector(`[data-spider-id="${match.id}"]`) : null);
    section?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });

    if (!match) return;
    const isHomeTarget = hash === '#overview' || hash === '#hero' || hash === '#engineering';
    if (options?.updateHistory !== false) {
      const nextUrl = isHomeTarget
        ? window.location.pathname
        : `${window.location.pathname}${hash}`;
      if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
    }
    setActiveInfoCard(isHomeTarget ? null : { profile: activeProfile, targetId: match.id });
    setSpiderReaction({ profile: activeProfile, targetId: match.id, targetPose: match.pose, travelMode: 'swing' });
  };
  // Keep navbar buttons, quick links and hero actions on one navigation path,
  // and sync contextual card state with browser back/forward (popstate) and hashchange.
  useEffect(() => {
    const syncFromLocation = () => {
      if (window.location.hash) {
        handleNavigateSection(window.location.hash, { updateHistory: false });
      } else {
        setActiveInfoCard(null);
        setSpiderReaction(null);
      }
    };
    const onSectionNavigate = (event: Event) => {
      const detail = (event as CustomEvent<{ href?: string }>).detail;
      if (detail?.href) handleNavigateSection(detail.href);
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('spider:navigate-section', onSectionNavigate);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('spider:navigate-section', onSectionNavigate);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeProfile, prefersReducedMotion]);

  const handleSelectProject = (project: ProjectCaseStudy) => {
    setSelectedProject(project);
    const isCampus = project.id === 'campusjobs';
    const targetId =
      activeProfile === 'recruiter'
        ? isCampus
          ? 'spider-campusjobs'
          : 'spider-online-exam'
        : activeProfile === 'developer'
        ? 'spider-architecture'
        : 'spider-featured-originals';
    setActiveInfoCard({ profile: activeProfile, targetId });
    setSpiderReaction({
      profile: activeProfile,
      targetId,
      targetPose: 'Sitting',
      travelMode: 'swing',
    });
  };

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ isOpen: true, message, type });
  };

  // If visiting `/` after intro has already been seen in this session, redirect to saved profile route
  useEffect(() => {
    if (resolved.kind === 'root' && hasSeenIntro()) {
      navigate(profileToRoute(getSavedProfile()), { replace: true });
    }
  }, [resolved.kind, navigate]);

  // Update route-specific title, meta description, and canonical URL
  useEffect(() => {
    if (resolved.kind !== 'route') return;
    const meta = ROUTE_SEO[resolved.route] || ROUTE_SEO['/explore'];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', `https://nilay-bhamare-portfolio.vercel.app${meta.path}`);
    }
  }, [resolved]);

  if (resolved.kind === 'not-found') {
    return (
      <NotFound
        onReturnHome={() => {
          navigateToProfile(getSavedProfile());
        }}
      />
    );
  }

  // Standalone Spider-Man 3D Inspection Studio (/spider-test)
  if (resolved.kind === 'route' && resolved.route === '/spider-test') {
    return (
      <ErrorBoundary fallbackTitle="3D Preview Error">
        <Suspense
          fallback={
            <div className="min-h-screen bg-stream-bg text-stream-muted flex items-center justify-center font-mono text-xs">
              Loading Spider-Man Inspection Studio...
            </div>
          }
        >
          <SpiderTestPage onReturnPortfolio={() => navigateToProfile(getSavedProfile())} />
        </Suspense>
      </ErrorBoundary>
    );
  }

  // Show CinematicIntro on `/` (fresh session) or `/profiles` (direct profile selector)
  const isProfilesRoute = resolved.kind === 'route' && resolved.route === '/profiles';
  const isRootIntro = resolved.kind === 'root' && !hasSeenIntro();

  if (isProfilesRoute || isRootIntro) {
    return (
      <ErrorBoundary fallbackTitle="Profile Selection Error">
        <CinematicIntro
          key={isProfilesRoute ? 'profiles' : 'reveal'}
          isOpen
          initialScene={isProfilesRoute ? 'profiles' : 'reveal'}
          onSelectProfile={(profile) => {
            navigateToProfile(profile);
          }}
          onSkip={() => {
            markIntroSeen();
            navigateToProfile(getSavedProfile(), { replace: isRootIntro });
          }}
        />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary fallbackTitle="Portfolio Application Error">
      <ScrollProgress profile={activeProfile} />

      <div className="relative min-h-screen bg-stream-bg text-stream-text flex flex-col font-sans selection:bg-stream-red/30 selection:text-stream-text">
        <SkipToContent />
        <CanvasBackground />

        <StreamingNavbar
          onOpenResume={() => setIsResumeOpen(true)}
          activeProfile={activeProfile}
          onOpenProfiles={() => navigate('/profiles')}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          onNavigateSection={handleNavigateSection}
        />

        <AnimatePresence mode="wait">
          <motion.main
            key={activeProfile}
            id="main-content"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 z-10"
          >
            {activeProfile === 'recruiter' && (
              <RecruiterPage
                onOpenResume={() => setIsResumeOpen(true)}
                onSelectProject={handleSelectProject}
                onShowToast={showToast}
              />
            )}

            {activeProfile === 'developer' && (
              <DeveloperPage
                onSelectProject={handleSelectProject}
                onShowToast={showToast}
                onSpiderReact={(tid, _speech, pose) => {
                  setActiveInfoCard({ profile: 'developer', targetId: tid });
                  setSpiderReaction({
                    profile: 'developer',
                    targetId: tid,
                    targetPose: pose ?? 'Idle',
                    travelMode: 'swing',
                  });
                }}
              />
            )}

            {activeProfile === 'explore' && (
              <ExplorePage
                onOpenResume={() => setIsResumeOpen(true)}
                onSelectProject={handleSelectProject}
                onShowToast={showToast}
              />
            )}
          </motion.main>
        </AnimatePresence>

        <Footer />

        <Suspense fallback={null}>
          <ResumeViewerModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />

          <ProjectDetailOverlay
            project={selectedProject}
            isOpen={selectedProject !== null}
            onClose={() => setSelectedProject(null)}
          />

          <SpiderManScene
            targetId={spiderState.targetId}
            targetPose={spiderState.targetPose}
            travelMode={spiderState.travelMode}
            isMinimized={false}
            isPaused={prefersReducedMotion}
          />
        </Suspense>

        <SpiderInfoCard
          targetId={visibleInfoTargetId}
          profile={activeProfile}
          onDismiss={() => setActiveInfoCard(null)}
          onOpenResume={() => setIsResumeOpen(true)}
          onSelectProject={(p) => setSelectedProject(p)}
        />

        <CommandPalette
          key={isCommandPaletteOpen ? 'cmd-open' : 'cmd-closed'}
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
          onNavigate={(route) => navigate(route)}
          onOpenResume={() => setIsResumeOpen(true)}
          onShowToast={showToast}
        />

        <Toast
          isOpen={toast.isOpen}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast((prev) => ({ ...prev, isOpen: false }))}
        />
      </div>
    </ErrorBoundary>
  );
};

export default App;
