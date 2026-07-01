export type ContentStatus = "draft" | "published" | "archived";

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  company: string;
  summary: string;
  stack: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  client: string;
  year: string;
  featured: boolean;
  status: ContentStatus;
  metrics: ProjectMetric[];
}

export interface BlogSection {
  heading?: string;
  body: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  coverImage: string;
  publishedAt: string;
  readingTime: string;
  content: string;
  author: string;
  featured: boolean;
  status: ContentStatus;
  seoTitle: string;
  seoDescription: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  message: string;
  avatarUrl: string;
  featured: boolean;
  approved: boolean;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  popular: boolean;
  ctaLabel: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  source: string;
  status: "new" | "contacted" | "qualified" | "won" | "closed";
  createdAt: string;
}

export interface SiteSettings {
  siteName: string;
  siteTitle: string;
  siteDescription: string;
  headline: string;
  subheadline: string;
  introBadge: string;
  whatsappNumber: string;
  whatsappMessage: string;
  email: string;
  location: string;
  availability: string;
  resumeUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  calComUrl: string;
  servicesCta: string;
  heroPortraitUrl: string;
  ogImageUrl: string;
}

export interface ContentSnapshot {
  services: ServiceItem[];
  timeline: TimelineEntry[];
  projects: Project[];
  blogs: BlogPost[];
  testimonials: Testimonial[];
  pricing: PricingTier[];
  faqs: FAQItem[];
  leads: Lead[];
  settings: SiteSettings;
}

export interface LeadInput {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  source?: string;
}

export interface ProjectInput {
  id?: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  client: string;
  year: string;
  featured: boolean;
  status: ContentStatus;
  metrics: ProjectMetric[];
}

export interface BlogInput {
  id?: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  coverImage: string;
  publishedAt: string;
  readingTime: string;
  content: string;
  author: string;
  featured: boolean;
  status: ContentStatus;
  seoTitle: string;
  seoDescription: string;
  tags: string[];
}

export interface TestimonialInput {
  id?: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  message: string;
  avatarUrl: string;
  featured: boolean;
  approved: boolean;
}
