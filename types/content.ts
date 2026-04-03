export type RoleSlug = "author" | "developer" | "admin" | "architect";
export type TopicLevel = "Beginner" | "Intermediate" | "Advanced";
export type TutorialCategory =
  | "Foundations"
  | "Authoring"
  | "Development"
  | "Workflows"
  | "Advanced Delivery"
  | "Operations"
  | "Quality & Optimization";
export type TopicCategorySlug =
  | "fundamentals"
  | "authoring"
  | "development"
  | "workflows"
  | "advanced"
  | "operations"
  | "optimization"
  | "resources";

export type Audience =
  | "Author"
  | "Developer"
  | "Admin"
  | "Architect"
  | "Marketer"
  | "Content Strategist";

export interface NavItem {
  href: string;
  label: string;
}

export interface TopicCategory {
  slug: TopicCategorySlug;
  title: string;
  description: string;
  highlight: string;
}

export interface Topic {
  slug: string;
  title: string;
  description: string;
  summary: string;
  level: TopicLevel;
  estimatedTime: string;
  audience: Audience[];
  prerequisites: string[];
  keyConcepts: string[];
  whyItMatters: string;
  realWorldExample: string;
  category: TopicCategorySlug;
  relatedTopics: string[];
  tutorialSlugs: string[];
  resourceSlugs: string[];
}

export interface LearningPath {
  slug: RoleSlug;
  title: string;
  shortLabel: string;
  tagline: string;
  description: string;
  level: string;
  estimatedDuration: string;
  targetAudience: string;
  overview: string;
  outcomes: string[];
  roadmap: string[];
  suggestedProjects: string[];
  tutorialSlugs: string[];
  resourceSlugs: string[];
}

export interface Tutorial {
  slug: string;
  title: string;
  description: string;
  summary: string;
  category: TutorialCategory;
  level: TopicLevel;
  duration: string;
  audience: Audience[];
  prerequisites: string[];
  objectives: string[];
  sections: TutorialSection[];
  example: TutorialExample;
  takeaways: string[];
  relatedTopics: string[];
  nextTutorials: string[];
  featured?: boolean;
}

export interface TutorialSection {
  title: string;
  description: string;
  steps: string[];
  codeSample?: {
    language: string;
    code: string;
    caption?: string;
  };
}

export interface TutorialExample {
  title: string;
  description: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  topicSlugs: string[];
}

export interface Resource {
  slug: string;
  title: string;
  description: string;
  type: "Tool" | "Documentation" | "Certification" | "Community" | "Starter Kit";
  audience: Audience[];
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  navItems: NavItem[];
  footerColumns: Array<{
    title: string;
    links: NavItem[];
  }>;
}
