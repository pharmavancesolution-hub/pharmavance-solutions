export type CategoryIconKey =
  | 'validation'
  | 'csv'
  | 'qms'
  | 'regulatory'
  | 'artwork'
  | 'documentation'
  | 'digital';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  categorySlug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  heroSummary: string;
  image: string;
  intro: string;
  whatItMeans: string;
  whyImportant: string[];
  guidelines: string[];
  methodology: WorkflowStep[];
  deliverables: string[];
  howWeSupport: string[];
  faqs: ServiceFaq[];
  showGamp5Diagram?: boolean;
}

export interface ServiceCategory {
  slug: string;
  legacyPaths: string[];
  code: string;
  title: string;
  shortTitle: string;
  iconKey: CategoryIconKey;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  summary: string;
  image: string;
  highlights: string[];
  typicalOutputs: string[];
  guidelines: string[];
  services: ServiceItem[];
  preservedOverviewOnly?: boolean;
}
