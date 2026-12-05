import { CATEGORIES, type Article, type CategoryId } from '../data/types';
import { SITE_INFO, STATIC_PAGES, type StaticPageId } from '../data/pages';

export interface SeoPayload {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogImage: string;
  keywords?: string;
  publishedTime?: string;
  jsonLd: Record<string, unknown>[];
}

const DEFAULT_OG_IMAGE = '/src/assets/images/mmu_nursing_campus_1796381941585.jpg';

function toAbsoluteUrl(origin: string, pathOrUrl?: string): string {
  if (!pathOrUrl) return `${origin}${DEFAULT_OG_IMAGE}`;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${origin}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

function toIstIsoTimestamp(dateISO: string): string {
  const cleaned = dateISO.trim().replace(' ', 'T');
  const m = cleaned.match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2})(?::(\d{2}))?)?/);
  if (!m) return `${cleaned}T09:00:00+05:30`;
  const datePart = m[1];
  const hmPart = m[2] || '09:00';
  const secPart = m[3] || '00';
  return `${datePart}T${hmPart}:${secPart}+05:30`;
}

export function buildHomeSeo(origin: string, category: CategoryId = 'all'): SeoPayload {
  const catMeta = CATEGORIES.find((c) => c.id === category);
  const isAll = category === 'all';
  const title = isAll
    ? 'JANZ TALES — शिक्षा, परीक्षा न्यूज़ और बोर्ड रिजल्ट्स'
    : `${catMeta?.label || 'खबरें'} — JANZ TALES`;
  const description = isAll
    ? 'Janz Tales — राजस्थान और भारत की परीक्षा न्यूज़, बोर्ड रिजल्ट्स, एडमिट कार्ड, और शिक्षा से जुड़ी विश्वसनीय हिंदी खबरें।'
    : `${catMeta?.description || 'ताज़ा हिंदी शिक्षा अपडेट'} — JANZ TALES (janztales.online)।`;
  const canonicalUrl = isAll ? `${origin}/` : `${origin}/category/${category}/`;

  return {
    title,
    description,
    canonicalUrl,
    ogType: 'website',
    ogImage: toAbsoluteUrl(origin, DEFAULT_OG_IMAGE),
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_INFO.name,
        url: `${origin}/`,
        inLanguage: 'hi-IN',
        description,
        publisher: {
          '@type': 'Organization',
          name: SITE_INFO.name,
          url: `${origin}/`,
        },
      },
    ],
  };
}

export function buildArticleSeo(origin: string, article: Article): SeoPayload {
  const canonicalUrl = `${origin}/post/${article.slug}/`;
  const ogImage = toAbsoluteUrl(origin, article.image);
  const faqBlock = article.blocks.find((b) => b.type === 'faq');

  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: article.title,
      description: article.excerpt,
      image: [ogImage],
      datePublished: toIstIsoTimestamp(article.dateISO),
      dateModified: toIstIsoTimestamp(article.dateISO),
      inLanguage: 'hi-IN',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      author: {
        '@type': 'Person',
        name: article.author,
        url: article.authorHandle,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_INFO.name,
        url: `${origin}/`,
      },
      articleSection: article.categoryLabel,
      keywords: article.keywords.join(', '),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'होम',
          item: `${origin}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: article.categoryLabel,
          item: `${origin}/category/${article.category}/`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.shortTitle,
          item: canonicalUrl,
        },
      ],
    },
  ];

  if (faqBlock && faqBlock.type === 'faq' && faqBlock.items.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqBlock.items.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    title: `${article.shortTitle} | JANZ TALES`,
    description: article.excerpt,
    canonicalUrl,
    ogType: 'article',
    ogImage,
    keywords: article.keywords.join(', '),
    publishedTime: toIstIsoTimestamp(article.dateISO),
    jsonLd: schemas,
  };
}

export function buildStaticPageSeo(origin: string, pageId: StaticPageId): SeoPayload {
  const page = STATIC_PAGES[pageId];
  const canonicalUrl = `${origin}/${pageId}/`;
  return {
    title: `${page.title} | JANZ TALES`,
    description: page.subtitle,
    canonicalUrl,
    ogType: 'website',
    ogImage: toAbsoluteUrl(origin, DEFAULT_OG_IMAGE),
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: page.title,
        description: page.subtitle,
        url: canonicalUrl,
        inLanguage: 'en-IN',
      },
    ],
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyDocumentSeo(seo: SeoPayload) {
  document.title = seo.title;
  upsertMeta('name', 'description', seo.description);
  if (seo.keywords) {
    upsertMeta('name', 'keywords', seo.keywords);
  }
  upsertMeta('property', 'og:type', seo.ogType);
  upsertMeta('property', 'og:site_name', SITE_INFO.name);
  upsertMeta('property', 'og:title', seo.title);
  upsertMeta('property', 'og:description', seo.description);
  upsertMeta('property', 'og:url', seo.canonicalUrl);
  upsertMeta('property', 'og:image', seo.ogImage);
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', seo.title);
  upsertMeta('name', 'twitter:description', seo.description);
  upsertMeta('name', 'twitter:image', seo.ogImage);
  upsertLink('canonical', seo.canonicalUrl);

  let script = document.getElementById('janz-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'janz-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(
    seo.jsonLd.length === 1 ? seo.jsonLd[0] : seo.jsonLd
  );
}
