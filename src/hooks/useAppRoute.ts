import { useState, useEffect, useCallback } from 'react';
import { AppRoute, ViewerProfile, profileToRoute, routeToProfile } from '../types/profile';

export type ResolvedPath =
  | { kind: 'root' }
  | { kind: 'route'; route: AppRoute }
  | { kind: 'not-found' };

const normalizePath = (pathname: string): string => {
  if (!pathname || pathname === '/index.html') return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
};

export const resolvePathname = (pathname: string): ResolvedPath => {
  const path = normalizePath(pathname);
  if (path === '/') return { kind: 'root' };
  if (
    path === '/profiles' ||
    path === '/recruiter' ||
    path === '/developer' ||
    path === '/explore' ||
    path === '/spider-test'
  ) {
    return { kind: 'route', route: path };
  }
  return { kind: 'not-found' };
};

export const getSavedProfile = (): ViewerProfile => {
  if (typeof window === 'undefined') return 'explore';
  try {
    const saved = sessionStorage.getItem('nilay_originals_profile');
    if (saved === 'recruiter' || saved === 'developer' || saved === 'explore') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'explore';
};

export const saveProfile = (profile: ViewerProfile) => {
  try {
    sessionStorage.setItem('nilay_originals_profile', profile);
  } catch {
    // ignore storage errors
  }
};

export const hasSeenIntro = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    return sessionStorage.getItem('nilay_originals_intro_seen') === '1';
  } catch {
    return false;
  }
};

export const markIntroSeen = () => {
  try {
    sessionStorage.setItem('nilay_originals_intro_seen', '1');
  } catch {
    // ignore storage errors
  }
};

export const useAppRoute = () => {
  const [resolved, setResolved] = useState<ResolvedPath>(() => {
    if (typeof window === 'undefined') return { kind: 'root' };
    return resolvePathname(window.location.pathname);
  });

  useEffect(() => {
    const handlePopState = () => {
      setResolved(resolvePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: AppRoute | '/', options?: { replace?: boolean }) => {
    if (typeof window === 'undefined') return;
    const current = normalizePath(window.location.pathname);
    if (current !== to) {
      if (options?.replace) {
        window.history.replaceState({}, '', to);
      } else {
        window.history.pushState({}, '', to);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    const profileFromRoute = routeToProfile(to);
    if (profileFromRoute) {
      saveProfile(profileFromRoute);
      markIntroSeen();
    }
    setResolved(resolvePathname(to));
  }, []);

  const navigateToProfile = useCallback(
    (profile: ViewerProfile, options?: { replace?: boolean }) => {
      saveProfile(profile);
      markIntroSeen();
      navigate(profileToRoute(profile), options);
    },
    [navigate]
  );

  return {
    resolved,
    navigate,
    navigateToProfile,
  };
};
