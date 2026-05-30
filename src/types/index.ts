export interface Attraction {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  category: string;
  tags: string[];
  highlights: string[];
  visitorInfo?: {
    bestTime?: string;
    duration?: string;
    accessibility?: string;
  };
  ctaLabel: string;
  featured?: boolean;
}

export interface Event {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  category: string;
  tags: string[];
  dateRange: string;
  schedule?: string[];
  location?: string;
  ctaLabel: string;
  featured?: boolean;
}

export interface Article {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  category: string;
  tags: string[];
  readTime?: string;
  ctaLabel: string;
  publishedAt?: string;
}

export interface Promotion {
  slug: string;
  title: string;
  shortDescription: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  badge?: string;
  promotionType?: string;
  dateRange?: string;
  location?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface SiteMetadata {
  siteName: string;
  tagline: string;
  description: string;
  baseUrl: string;
  ogImage?: string;
}
