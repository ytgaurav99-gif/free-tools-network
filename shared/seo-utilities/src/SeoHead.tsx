import React, { useEffect } from 'react';
import type { SeoHeadProps } from './types';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  siteUrl,
  path,
  siteName,
  ogImage,
  gscVerification,
  breadcrumbs,
  faqs,
  isToolPage = false,
  toolCategory = 'UtilitiesApplication'
}) => {
  const cleanBase = siteUrl.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${cleanBase}${cleanPath === '/' ? '/' : cleanPath}`;

  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', siteName);
    if (ogImage) upsertMeta('property', 'og:image', ogImage);

    upsertMeta('name', 'twitter:card', ogImage ? 'summary_large_image' : 'summary');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    if (gscVerification) {
      upsertMeta('name', 'google-site-verification', gscVerification);
    }

    const scripts: HTMLScriptElement[] = [];
    const addJsonLd = (data: Record<string, unknown>) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-ftn-seo', 'true');
      s.textContent = JSON.stringify(data);
      document.head.appendChild(s);
      scripts.push(s);
    };

    if (breadcrumbs && breadcrumbs.length > 0) {
      addJsonLd({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: `${cleanBase}${b.path.startsWith('/') ? b.path : `/${b.path}`}`
        }))
      });
    }

    if (isToolPage) {
      addJsonLd({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: title,
        description,
        url: canonicalUrl,
        applicationCategory: toolCategory,
        operatingSystem: 'Any',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        }
      });
    }

    if (faqs && faqs.length > 0) {
      addJsonLd({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer
          }
        }))
      });
    }

    return () => {
      scripts.forEach((s) => s.remove());
    };
  }, [title, description, canonicalUrl, siteName, ogImage, gscVerification, breadcrumbs, faqs, isToolPage, toolCategory, cleanBase]);

  return null;
};
