'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useIntersection } from '../hooks/useIntersection';
import { caseStudies } from '@/data/caseStudies';

function WorkBlock({ study, index }: { study: any, index: number }) {
  const { elementRef, isVisible } = useIntersection({ threshold: 0.2 });
  const isEven = index % 2 === 0;

  return (
    <div ref={elementRef} className="py-20 overflow-hidden">
      <div className={`container mx-auto px-4 max-w-7xl flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24`}>
        
        {/* Image Side */}
        <div className={`w-full lg:w-1/2 transition-all duration-1000 ${
          isVisible 
            ? isEven ? 'opacity-100 translate-x-0' : 'opacity-100 translate-x-0'
            : isEven ? 'opacity-0 -translate-x-20' : 'opacity-0 translate-x-20'
        }`}>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-2xl group">
             <Image
               src={study.image}
               alt={study.title}
               fill
               className="object-cover transition-transform duration-700 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
          </div>
        </div>

        {/* Text Side */}
        <div className={`w-full lg:w-1/2 transition-all duration-1000 delay-200 ${
           isVisible 
             ? isEven ? 'opacity-100 translate-x-0' : 'opacity-100 translate-x-0' 
             : isEven ? 'opacity-0 translate-x-20' : 'opacity-0 -translate-x-20'
        }`}>
           <span className="text-accent-primary font-bold uppercase tracking-widest text-xs mb-4 block">
             Featured Work
           </span>
           <h2 className="text-xl text-text-muted mb-2 font-medium">
             See how our advisory drives real outcomes
           </h2>
           <h3 className="text-3xl lg:text-4xl font-serif font-bold text-primary-dark mb-6 leading-tight">
             {study.title}
           </h3>
           
           <div className="mb-8">
             <span className="inline-block bg-primary-dark text-white px-4 py-1.5 rounded-full text-sm font-medium">
                {study.results[0].label}: {study.results[0].value}
             </span>
           </div>

           <Link href={`/work/${study.slug}`} className="text-accent-primary font-bold text-lg hover:text-accent-hover transition-colors inline-flex items-center group">
             View case study 
             <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
           </Link>
        </div>

      </div>
    </div>
  );
}

export function FeaturedWork() {
  return (
    <section className="bg-white">
      {caseStudies.map((study, index) => (
        <WorkBlock key={study.slug} study={study} index={index} />
      ))}
    </section>
  );
}
