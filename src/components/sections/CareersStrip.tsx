'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { careers } from '@/data/careers';
import { FadeInView } from '../animations/FadeInView';

export function CareersStrip() {
  const openings = careers.slice(0, 4);

  return (
    <section className="bg-primary-darker py-20 relative overflow-hidden">
      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <FadeInView direction="up">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Join the SCLADE team
            </h2>
            <p className="text-white/60 text-lg">Looking for advisors, strategists, and execution partners.</p>
          </div>
          <Link href="/careers" className="text-accent-primary hover:text-white transition-colors mt-6 md:mt-0 font-medium">
             Show all openings →
          </Link>
        </div>
        </FadeInView>

        <div className="grid grid-cols-1 divide-y divide-white/10 border-t border-b border-white/10">
          {openings.map((job) => (
             <Link key={job.slug} href={`/careers/${job.slug}`} className="group block">
               <div className="py-6 flex items-center justify-between transition-colors hover:bg-white/5 px-4 -mx-4 rounded">
                  <div className="flex items-center gap-4">
                     <h3 className="text-xl font-medium text-white group-hover:text-accent-primary transition-colors">
                       {job.title}
                     </h3>
                     <span className="bg-accent-primary text-black text-xs font-bold px-2 py-0.5 rounded-full">
                       {job.experience}
                     </span>
                  </div>
                  <ArrowRight className="text-white/40 w-6 h-6 transform group-hover:translate-x-2 transition-all group-hover:text-accent-primary" />
               </div>
             </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
