'use client';

import { useState } from 'react';
import { services } from '@/data/services';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { CTABanner } from '@/components/sections/CTABanner';

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState(services[0].id);
  const activeCategory = services.find(s => s.id === activeTab);

  return (
    <>
      <section className="pt-40 pb-20 bg-primary-dark text-white">
        <div className="container mx-auto px-4 max-w-7xl text-center">
           <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">What We Do</h1>
           <p className="text-xl text-gray-400 max-w-2xl mx-auto">
             We help businesses design strategy, build technology, and execute growth through structured advisory and delivery support.
           </p>
        </div>
      </section>

      <section className="bg-white min-h-screen">
         {/* Tabs */}
         <div className="sticky top-[88px] z-30 bg-white/95 backdrop-blur border-b border-border shadow-sm">
           <div className="container mx-auto px-4 max-w-7xl overflow-x-auto scrollbar-hide">
              <div className="flex w-max min-w-full md:justify-center">
                 {services.map((s) => (
                   <button
                     key={s.id}
                     onClick={() => setActiveTab(s.id)}
                     className={`px-8 py-5 text-sm font-bold uppercase tracking-widest transition-all relative whitespace-nowrap ${
                       activeTab === s.id 
                         ? 'text-accent-primary' 
                         : 'text-text-muted hover:text-primary-dark'
                     }`}
                   >
                     {s.title}
                     {activeTab === s.id && (
                       <span className="absolute bottom-0 left-0 w-full h-0.5 bg-accent-primary animate-scale-fade" />
                     )}
                   </button>
                 ))}
              </div>
           </div>
         </div>

         {/* Content */}
         <div className="container mx-auto px-4 max-w-7xl py-20 min-h-[60vh] animate-fade-up key={activeTab}">
            <div className="mb-12 text-center">
               <h2 className="text-3xl font-serif font-bold mb-4">{activeCategory?.description}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {activeCategory?.items.map((service) => (
                 <Link key={service.slug} href={`/services/${service.slug}`} className="group">
                    <div className="bg-bg-light p-8 rounded-lg h-full border border-transparent hover:border-accent-primary hover:bg-white hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                       <div className="absolute top-0 left-0 w-full h-1 bg-accent-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                       
                       <div className="mb-6 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                          <activeCategory.icon className="w-6 h-6 text-primary-dark" />
                       </div>
                       
                       <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                       <p className="text-text-secondary mb-6 line-clamp-2">{service.description}</p>
                       
                       <ul className="space-y-2 mb-8">
                          {service.features.map(f => (
                            <li key={f} className="text-sm text-text-muted flex items-center">
                               <span className="w-1.5 h-1.5 bg-accent-primary rounded-full mr-2" />
                               {f}
                            </li>
                          ))}
                       </ul>

                       <span className="text-accent-primary font-bold text-sm uppercase tracking-wider flex items-center mt-auto">
                          Learn more <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                       </span>
                    </div>
                 </Link>
               ))}
               
               {activeCategory?.items.length === 0 && (
                 <div className="col-span-full text-center py-20 text-text-muted">
                    More services coming soon in this category.
                 </div>
               )}
            </div>
         </div>
      </section>

      <CTABanner />
    </>
  );
}
