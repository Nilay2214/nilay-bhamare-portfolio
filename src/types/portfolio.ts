export type ProjectCategory = 'All' | 'Full-Stack' | 'Core Java';

export interface SocialLinks {
  github: string;
  linkedin: string;
  leetcode: string;
  email: string;
  phone: string;
  resumeUrl: string;
}

export interface ImageConfig {
  hero: string;
}

export interface PersonalInfo {
  name: string;
  preferredName?: string;
  role: string;
  headlinePrimary: string;
  headlineSecondary: string;
  supportingCopy: string;
  bio: string[];
  principles: string[];
  location: string;
  email: string;
  phone: string;
  availability: string;
  graduationYear: string;
  degreeSummary: string;
  social: SocialLinks;
  images: ImageConfig;
  resumeDownloadName: string;
  currentlyBuilding: string;
  currentlyLearning: string;
  currentFocus: string;
  careerTarget: string;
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
  quickNote: string;
}

export interface ProjectWorkflow {
  actor: string;
  capabilities: string[];
}

export interface ProjectPreviewImage {
  src: string;
  alt: string;
  label: string;
}

export interface ProjectCaseStudy {
  id: string;
  projectNumber: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: 'Full-Stack' | 'Core Java';
  featured: boolean;
  role: string;
  timeline: string;
  liveUrl?: string;
  githubUrl: string;
  repoName: string;
  previewImages?: ProjectPreviewImage[];
  technologies: string[];
  problem: string;
  approach: string;
  myContribution: string;
  architectureDescription: string;
  architectureFlow: string[];
  workflows: ProjectWorkflow[];
  keyChallenges: { challenge: string; solution: string }[];
  keyLearnings: string[];
}

export interface SkillItem {
  name: string;
  context: string;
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
  type: 'Training & Project Program' | 'Internship' | 'Full-time';
  period: string;
  description: string[];
  technologies: string[];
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
  platform: 'LeetCode' | 'GitHub';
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
