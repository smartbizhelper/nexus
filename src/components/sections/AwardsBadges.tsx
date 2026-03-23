'use client';

import { awards } from '@/data/awards';
import Link from 'next/link';
import { FadeInView } from '../animations/FadeInView';

export function AwardsBadges() {
  return (
    <section className="bg-bg-light py-10 overflow-hidden border-b border-border">
      <FadeInView direction="up" className="container mx-auto px-4 max-w-7xl flex flex-col lg:flex-row items-center gap-8">
        
        <div className="lg:w-1/3 shrink-0 text-center lg:text-left">
          <h2 className="text-2xl font-serif font-bold text-primary-dark leading-tight">
            A trusted business &<br className="hidden lg:block"/>technology advisory firm
          </h2>
        </div>

        <div className="lg:w-2/3 w-full overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
          <div className="flex gap-6 w-max px-4">
             {awards.slice(0, 5).map((award, index) => (
               <div 
                key={index} 
                className="bg-white p-4 rounded shadow-sm min-w-[200px] border border-gray-100 flex flex-col justify-start hover:shadow-md transition-shadow"
               >
                 <span className="text-xs font-bold text-accent-primary mb-2 block">{award.year}</span>
                 <div className="w-12 h-12 bg-gray-100 rounded mb-3" /> {/* Placeholder Logo */}
                 <h4 className="font-bold text-sm text-primary-dark line-clamp-2 mb-1">{award.name}</h4>
                 <p className="text-xs text-text-muted">{award.project}</p>
               </div>
             ))}
             <div className="flex items-center justify-center min-w-[100px]">
                <Link href="/about" className="text-accent-primary font-medium hover:underline text-sm whitespace-nowrap">
                   View more →
                </Link>
             </div>
          </div>
        </div>

      </FadeInView>
    </section>
  );
}
