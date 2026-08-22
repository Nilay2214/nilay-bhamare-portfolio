export type ProjectCategory = 'Full-Stack' | 'AI & Backend' | 'Frontend & Tools' | 'All';

export interface SocialLinks {
  github: string;
  linkedin: string;
  leetcode: string;
  email: string;
  phone: string;
  resumeUrl: string;
}

export interface SecondaryImageSlot {
  src: string;
  enabled: boolean;
  alt?: string;
}

export interface ImageConfig {
  hero: string;
  secondary: SecondaryImageSlot;
}

export interface PersonalInfo {
  name: string;
  preferredName?: string;
  role: string;
  rolePills: string[];
  tagline: string;
  statementWords: string[];
  storyHeadline: string;
  bio: string[];
  location: string;
  email: string;
  phone: string;
  availability: string;
  statusBadge: string;
  graduationYear: string;
  degreeSummary: string;
  social: SocialLinks;
  images: ImageConfig;
  resumeDownloadName: string;
  currentlyBuilding: string;
  currentlyLearning: string;
  currentFocus?: string;
  careerGoal: string;
  careerTarget?: string;
}

export interface RecruiterSnapshot {
  targetRoles: string[];
  availabilityDate: string;
  degreeSummary: string;
  graduationYear: string;
  collegeName: string;
  universityName: string;
  coreStrengths: string[];
  primaryLanguages: string[];
  primaryFrameworks: string[];
  primaryDatabases: string[];
  coreCompetencies: string[];
  quickNote: string;
}

export interface ProjectCaseStudy {
  id: string;
  projectNumber: string;
  title: string;
  tagline: string;
  category: 'Full-Stack' | 'AI & Backend' | 'Frontend & Tools';
  featured: boolean;
  role: string;
  timeline: string;
  liveUrl?: string;
  githubUrl?: string;
  repoName?: string;
  isConceptualVisual?: boolean;
  technologies: string[];
  problem: string;
  approach: string;
  whyApproach?: string;
  engineeringChallenge?: string;
  architectureDescription: string;
  architectureFlow?: string[];
  keyChallenges: { challenge: string; solution: string }[];
  measurableOutcomes: string[];
  keyLearnings: string[];
  codeHighlight?: {
    language: string;
    title: string;
    description: string;
    code: string;
  };
}

export interface SkillItem {
  name: string;
  level?: 'Proficient' | 'Familiar' | 'Working Knowledge';
  usageContext?: string;
  isPrimary?: boolean;
  subConcepts?: string[];
  usedIn?: string;
}

export interface SkillCategory {
  title: string;
  chapterNumber: string;
  description: string;
  skills: SkillItem[];
}

export interface WorkExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Project / Academic' | 'Freelance';
  period: string;
  description: string[];
  technologies: string[];
  verified: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  university: string;
  location: string;
  period: string;
  highlights: string[];
  relevantCoursework: string[];
}

export interface CodingProfileStats {
  platform: 'LeetCode' | 'GitHub' | 'HackerRank' | 'GeeksforGeeks';
  handle: string;
  profileUrl: string;
  verifiedDetails: string;
  keyTopics: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  skills: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  description: string;
  highlightBadge?: string;
}
