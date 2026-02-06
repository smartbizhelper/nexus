'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { blogPosts } from '@/data/blogPosts';
import { CTABanner } from '@/components/sections/CTABanner';

export default function BlogPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Development', 'Design', 'Technology'];

  const filteredPosts = activeFilter === 'All' 
    ? blogPosts 
    : blogPosts.filter(p => p.type === activeFilter);

  return (
    <>
      <section className="pt-40 pb-20 bg-primary-dark text-white text-center">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Insights & Perspectives</h1>
        <p className="text-xl text-gray-400">Thoughts on technology, design, and the future of digital.</p>
      </section>

      <section className="py-20 bg-bg-light min-h-screen">
         <div className="container mx-auto px-4 max-w-7xl">
            {/* Filter */}
            <div className="flex justify-center gap-6 mb-16 border-b border-gray-200 pb-4 w-max mx-auto">
               {filters.map(f => (
                 <button
                   key={f}
                   onClick={() => setActiveFilter(f)}
                   className={`font-bold transition-colors pb-4 -mb-4.5 border-b-2 ${
                     activeFilter === f ? 'text-accent-primary border-accent-primary' : 'text-text-muted border-transparent hover:text-primary-dark'
                   }`}
                 >
                   {f}
                 </button>
               ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {filteredPosts.map(post => (
                 <Link key={post.slug} href={`/blog/${post.slug}`} className="group block h-full">
                    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                       <div className="relative aspect-video overflow-hidden">
                          <Image 
                            src={post.image} 
                            alt={post.title} 
                            fill 
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded shadow-sm">
                             {post.type}
                          </div>
                       </div>
                       <div className="p-6 flex flex-col flex-1">
                          <div className="text-xs text-text-muted mb-3 flex justify-between">
                             <span>{post.date}</span>
                             <span>{post.readTime}</span>
                          </div>
                          <h2 className="text-xl font-serif font-bold text-primary-dark mb-3 group-hover:text-accent-primary transition-colors line-clamp-2">
                             {post.title}
                          </h2>
                          <p className="text-text-secondary line-clamp-3 text-sm flex-1">
                             {post.excerpt}
                          </p>
                          <div className="mt-6 text-accent-primary font-bold text-sm uppercase tracking-wider">
                             Read Article →
                          </div>
                       </div>
                    </div>
                 </Link>
               ))}
            </div>
         </div>
      </section>

      <CTABanner />
    </>
  );
}
