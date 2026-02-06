/**
 * JSON-LD structured data generators for SEO.
 * Each function returns a plain object ready for serialisation into a <script> tag.
 */

import { blogPosts } from '@/data/blogPosts';
import { careers } from '@/data/careers';

const SITE_URL = 'https://nexustech.com';
const ORG_NAME = 'Nexus Tech';

/* ------------------------------------------------------------------ */
/*  Organisation                                                       */
/* ------------------------------------------------------------------ */
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: ORG_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: 'Leading software services and digital solutions provider',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'San Jose',
      addressRegion: 'CA',
      addressCountry: 'US',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-555-0100',
      contactType: 'Sales',
      email: 'sales@nexustech.com',
      availableLanguage: ['English'],
    },
    sameAs: [
      'https://www.linkedin.com/company/nexustech',
      'https://github.com/nexustech',
      'https://twitter.com/nexustech',
    ],
  };
}

/* ------------------------------------------------------------------ */
/*  Website + SearchAction                                             */
/* ------------------------------------------------------------------ */
export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: ORG_NAME,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

/* ------------------------------------------------------------------ */
/*  Service                                                            */
/* ------------------------------------------------------------------ */
export function generateServiceSchema(title: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description,
    provider: { '@type': 'Organization', name: ORG_NAME, url: SITE_URL },
    areaServed: { '@type': 'Country', name: 'United States' },
  };
}

/* ------------------------------------------------------------------ */
/*  BlogPosting                                                        */
/* ------------------------------------------------------------------ */
export function generateBlogPostSchema(slug: string) {
  const post = blogPosts.find(p => p.slug === slug);
  if (!post) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: ORG_NAME },
    publisher: {
      '@type': 'Organization',
      name: ORG_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${slug}` },
  };
}

/* ------------------------------------------------------------------ */
/*  JobPosting                                                         */
/* ------------------------------------------------------------------ */
export function generateJobPostingSchema(slug: string) {
  const job = careers.find(j => j.slug === slug);
  if (!job) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    datePosted: '2026-01-15',
    validThrough: '2026-12-31',
    employmentType: job.type === 'Full-time' ? 'FULL_TIME' : job.type,
    hiringOrganization: {
      '@type': 'Organization',
      name: ORG_NAME,
      sameAs: SITE_URL,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.location.split('/')[0].trim(),
        addressCountry: 'US',
      },
    },
  };
}

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */
export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
