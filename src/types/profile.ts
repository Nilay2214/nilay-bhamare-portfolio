export type ViewerProfile = 'recruiter' | 'developer' | 'explore';

export type AppRoute = '/profiles' | '/recruiter' | '/developer' | '/explore' | '/spider-test';

export interface ProfileOption {
  id: ViewerProfile;
  route: AppRoute;
  number: string;
  title: string;
  label: string;
  subtitle: string;
  focusSummary: string;
}

export const VIEWER_PROFILES: ProfileOption[] = [
  {
    id: 'recruiter',
    route: '/recruiter',
    number: '01',
    title: 'Recruiter',
    label: 'Professional Overview',
    subtitle: 'Polished hiring summary, skills, education, and direct resume access.',
    focusSummary: 'Overview · Skills · Projects · Resume · Contact',
  },
  {
    id: 'developer',
    route: '/developer',
    number: '02',
    title: 'Developer',
    label: 'Engineering Experience',
    subtitle: 'Interactive system architecture, backend deep dives, and source code.',
    focusSummary: 'Engineering · Architecture · Projects · GitHub',
  },
  {
    id: 'explore',
    route: '/explore',
    number: '03',
    title: 'Explore Everything',
    label: 'Complete Portfolio',
    subtitle: 'Enter the full Nilay Originals cinematic streaming experience.',
    focusSummary: 'Home · Originals · Projects · Skills · Journey',
  },
];

export const profileToRoute = (profile: ViewerProfile): AppRoute => {
  switch (profile) {
    case 'recruiter':
      return '/recruiter';
    case 'developer':
      return '/developer';
    case 'explore':
    default:
      return '/explore';
  }
};

export const routeToProfile = (route: string): ViewerProfile | null => {
  if (route === '/recruiter') return 'recruiter';
  if (route === '/developer') return 'developer';
  if (route === '/explore') return 'explore';
  return null;
};
