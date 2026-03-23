'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { caseStudies } from '@/data/caseStudies';
import { CTABanner } from '@/components/sections/CTABanner';

export default function WorkPage() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Business Strategy', 'Technology & Digital', 'Financial Planning', 'Fundraising Advisory'];

  const filtered = filter === 'All' 
    ? caseStudies 
    : caseStudies.filter(c => c.category.includes(filter) || c.category === filter);

  return (
    <>
      <section className="pt-40 pb-20 bg-primary-dark text-white">
        <div className="container mx-auto px-4 max-w-7xl text-center">
           <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Our Work</h1>
           <p className="text-xl text-gray-400 max-w-2xl mx-auto">
             Real impact for real businesses. Explore how we help companies grow, scale, and raise capital.
           </p>
        </div>
      </section>

      <section className="bg-white min-h-screen py-20">
         <div className="container mx-auto px-4 max-w-7xl">
            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-4 mb-16">
               {categories.map(cat => (
                 <button
                   key={cat}
                   onClick={() => setFilter(cat)}
                   className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                     filter === cat 
                       ? 'bg-accent-primary text-black' 
                       : 'bg-bg-light text-text-secondary hover:bg-gray-200'
                   }`}
                 >
                   {cat}
                 </button>
               ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
               {filtered.map((study) => (
                 <Link key={study.slug} href={`/work/${study.slug}`} className="group block">
                    <div className="relative aspect-video rounded-lg overflow-hidden mb-6 shadow-md shadow-gray-200 group-hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                       <Image 
                         src={study.image} 
                         alt={study.title} 
                         fill 
                         className="object-cover transition-transform duration-700 group-hover:scale-105"
                       />
                       <div className="absolute top-4 left-4 bg-accent-primary text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                          {study.category}
                       </div>
                    </div>
                    <div className="px-2">
                       <h3 className="text-2xl font-serif font-bold text-primary-dark mb-2 group-hover:text-accent-primary transition-colors">
                          {study.title}
                       </h3>
                       <p className="text-text-muted mb-4">{study.client} • {study.industry}</p>
                       <span className="text-accent-primary font-bold text-sm uppercase tracking-wider inline-flex items-center">
                          View Case Study <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                       </span>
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
