import { LucideIcon } from 'lucide-react';

export interface Service {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  href: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  delivery: string;
  support: string;
  features: string[];
  highlighted?: boolean;
}

export interface Testimonial {
  name: string;
  business: string;
  review: string;
  avatarSeed: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  date: string;
  readTime: string;
  image: string;
}
