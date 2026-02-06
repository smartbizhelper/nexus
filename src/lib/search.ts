import { services } from '@/data/services';
import { caseStudies } from '@/data/caseStudies';
import { blogPosts } from '@/data/blogPosts';
import { careers } from '@/data/careers';

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  url: string;
  category: 'Service' | 'Case Study' | 'Blog' | 'Career' | 'Page';
}

const staticPages: SearchResult[] = [
  { id: 'page-home', title: 'Home', description: 'Nexus Tech — Software Services & Digital Solutions', url: '/', category: 'Page' },
  { id: 'page-about', title: 'About Us', description: 'Our story, culture, leadership, and mission', url: '/about', category: 'Page' },
  { id: 'page-services', title: 'Services', description: 'All services we offer', url: '/services', category: 'Page' },
  { id: 'page-work', title: 'Our Work', description: 'Case studies and portfolio', url: '/work', category: 'Page' },
  { id: 'page-clients', title: 'Clients', description: 'Trusted by industry leaders', url: '/clients', category: 'Page' },
  { id: 'page-blog', title: 'Blog', description: 'Insights, tutorials, and articles', url: '/blog', category: 'Page' },
  { id: 'page-careers', title: 'Careers', description: 'Open positions at Nexus Tech', url: '/careers', category: 'Page' },
  { id: 'page-contact', title: 'Contact', description: 'Get in touch with our team', url: '/contact', category: 'Page' },
];

let searchIndex: SearchResult[] | null = null;

function buildSearchIndex(): SearchResult[] {
  if (searchIndex) return searchIndex;

  const results: SearchResult[] = [...staticPages];

  services.forEach(cat => {
    cat.items.forEach(item => {
      results.push({
        id: `service-${item.slug}`,
        title: item.title,
        description: item.description,
        url: `/services/${item.slug}`,
        category: 'Service',
      });
    });
  });

  caseStudies.forEach(study => {
    results.push({
      id: `case-${study.slug}`,
      title: study.title,
      description: study.description,
      url: `/work/${study.slug}`,
      category: 'Case Study',
    });
  });

  blogPosts.forEach(post => {
    results.push({
      id: `blog-${post.slug}`,
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      category: 'Blog',
    });
  });

  careers.forEach(job => {
    results.push({
      id: `career-${job.slug}`,
      title: job.title,
      description: job.description,
      url: `/careers/${job.slug}`,
      category: 'Career',
    });
  });

  searchIndex = results;
  return results;
}

export function searchContent(query: string): SearchResult[] {
  if (!query || query.trim().length < 2) return [];

  const index = buildSearchIndex();
  const q = query.toLowerCase().trim();
  const words = q.split(/\s+/);

  return index
    .map(item => {
      const title = item.title.toLowerCase();
      const desc = item.description.toLowerCase();
      let score = 0;

      // Exact title match
      if (title === q) score += 100;
      // Title starts with query
      else if (title.startsWith(q)) score += 50;
      // Title contains query
      else if (title.includes(q)) score += 30;

      // Word-level matching
      words.forEach(word => {
        if (title.includes(word)) score += 10;
        if (desc.includes(word)) score += 5;
      });

      // Category match
      if (item.category.toLowerCase().includes(q)) score += 8;

      return { ...item, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}
