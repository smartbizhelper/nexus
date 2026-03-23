'use client';

import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/data/blogPosts';

export function NewsStrip() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <section className="bg-bg-light py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-12">
          <h2 className="text-4xl font-serif font-bold text-primary-dark mb-4">Insights & Perspectives</h2>
          <p className="text-text-muted text-lg">Strategy, technology, and growth insights from the SCLADE team.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {latestPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <div className="bg-white rounded overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative aspect-video overflow-hidden">
                  <Image 
                    src={post.image} 
                    alt={post.title} 
                    fill 
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs text-text-muted uppercase tracking-wider mb-2 block">{post.readTime}</span>
                  <h3 className="text-lg font-serif font-bold text-primary-dark line-clamp-2 group-hover:text-accent-primary transition-colors">
                    {post.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link href="/blog" className="text-accent-primary font-bold hover:underline inline-flex items-center">
            More latest news <span className="ml-2">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
