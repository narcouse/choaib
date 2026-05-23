export type Page = 'home' | 'about' | 'services' | 'portfolio' | 'blog' | 'contact' | 'privacy' | 'terms';

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string; // references Lucide icon key
  image: string;
  benefits: string[];
  features: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Websites' | 'Marketing' | 'Branding' | 'SEO' | 'Content';
  description: string;
  fullDetail: string;
  image: string;
  results: string;
  client: string;
  year: string;
  scope: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Strategy' | 'Development' | 'SEO' | 'Marketing' | 'Branding';
  summary: string;
  content: string;
  image: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  tags: string[];
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
  duration: string;
  details: string[];
}

export interface SkillItem {
  name: string;
  percentage: number;
}
