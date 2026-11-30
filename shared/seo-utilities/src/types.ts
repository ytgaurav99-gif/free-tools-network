export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SeoHeadProps {
  title: string;
  description: string;
  siteUrl: string;
  path: string;
  siteName: string;
  ogImage?: string;
  gscVerification?: string;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FaqItem[];
  isToolPage?: boolean;
  toolCategory?: string;
}

export interface SitemapRoute {
  path: string;
  lastmod?: string;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  priority?: number;
}
