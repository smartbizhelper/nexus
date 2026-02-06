'use client';

import Image from 'next/image';
import { StarRating } from '../ui/StarRating';
import { testimonials } from '@/data/clients';
import { FadeInView } from '../animations/FadeInView';
import { StaggerChildren } from '../animations/StaggerChildren';

export function Testimonials() {
  return (
    <section className="bg-white py-20 border-t border-border">
      <div className="container mx-auto px-4 max-w-7xl">
        <FadeInView direction="up">
          <h2 className="text-4xl font-serif font-bold text-center text-primary-dark mb-16">
            What our clients say
          </h2>
        </FadeInView>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div 
              key={index} 
              className="bg-bg-lighter p-8 rounded-lg relative hover:shadow-lg transition-shadow duration-300 border-t-4 border-transparent hover:border-accent-primary group"
            >
              <div className="mb-6">
                <StarRating rating={t.rating} />
              </div>
              <p className="text-text-secondary text-lg mb-8 italic leading-relaxed">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <Image src={t.avatar} alt={t.author} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-primary-dark">{t.author}</h4>
                  <p className="text-xs text-text-muted uppercase tracking-wider">{t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
