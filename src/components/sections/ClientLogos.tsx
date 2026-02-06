'use client';

import Image from 'next/image';
import { clients, testimonials } from '@/data/clients';
import { useIntersection } from '../hooks/useIntersection';

export function ClientLogos() {
  const { elementRef, isVisible } = useIntersection();

  return (
    <section className="bg-bg-light py-20" ref={elementRef}>
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-4xl font-serif font-bold text-center text-primary-dark mb-16">
          Trusted by Industry Leaders
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {clients.map((client, index) => (
            <div 
              key={client.name} 
              className={`bg-white rounded-lg p-6 flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-500 hover:scale-105 border border-border h-32 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {/* Using text placeholder if logo URL is dummy, but assumes working images */}
              <div className="relative w-full h-full">
                 <Image 
                   src={client.logo} 
                   alt={client.name} 
                   fill 
                   className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                 />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
