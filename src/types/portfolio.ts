export interface AboutSections {
  personalIntro: string;
  education: string;
  experience: string;
  careerGoals: string;
  philosophy: string;
  personalInterests: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface SiteProfile {
  fullName: string;
  professionalTitle: string;
  headline: string;
  introBio: string;
  interestsSummary: string;
  profileImageUrl: string;
  availabilityEnabled: boolean;
  availabilityLabel: string;
  cvDownloadUrl: string;
  contactEmail: string;
  githubUrl: string;
  linkedinUrl: string;
  whatsappUrl: string;
  locationLabel: string;
  aboutSections: AboutSections;
  skillCategories: SkillCategory[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  technologies: string[];
  features: string[];
  screenshotUrl: string;
  githubUrl: string;
  liveUrl: string;
  isSampleTemplate: boolean;
  challenge: string;
  implementation: string;
  outcome: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImageUrl: string;
  featured: boolean;
  published: boolean;
  readingTimeMinutes: number;
  authorName: string;
  publishedDate: string;
}

export type ContactStatus = 'unread' | 'read' | 'replied' | 'archived';

export interface ContactMessageItem {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  status: ContactStatus;
  createdAtIso: string;
}

/**
 * Validation constants synchronized with firebase-blueprint.json & firestore.rules
 */
export const FIELD_LIMITS = {
  SLUG_PATTERN: /^[a-z0-9-]+$/,
  EMAIL_PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
  FULL_NAME_MAX: 80,
  TITLE_MAX: 120,
  HEADLINE_MAX: 180,
  INTRO_BIO_MAX: 800,
  INTERESTS_MAX: 600,
  URL_MAX: 500,
  LINK_MAX: 300,
  ABOUT_SECTION_MAX: 1500,
  PROJECT_SUMMARY_MAX: 360,
  PROJECT_CASE_SECTION_MAX: 2500,
  PROJECT_TECH_MAX: 15,
  PROJECT_FEATURES_MAX: 12,
  ARTICLE_TITLE_MAX: 160,
  ARTICLE_EXCERPT_MAX: 400,
  ARTICLE_CONTENT_MAX: 45000,
  ARTICLE_TAGS_MAX: 10,
  CONTACT_NAME_MAX: 100,
  CONTACT_EMAIL_MAX: 150,
  CONTACT_SUBJECT_MAX: 160,
  CONTACT_MESSAGE_MAX: 4000,
} as const;
