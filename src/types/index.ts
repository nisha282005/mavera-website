export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ProblemCard {
  id: string;
  title: string;
  description: string;
}

export interface ModuleSummary {
  id: string;
  title: string;
  description: string;
  to: string;
  icon: 'layers' | 'database' | 'shield';
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface PlanItem {
  name: string;
  tagline: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  isExternal?: boolean;
  popular?: boolean;
}
