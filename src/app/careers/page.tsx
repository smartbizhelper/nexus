'use client';

import { useState } from 'react';
import Link from 'next/link';
import { careers } from '@/data/careers';
import { Button } from '@/components/ui/Button';
import { ChevronDown } from 'lucide-react';

export default function CareersPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      <section className="pt-40 pb-20 bg-primary-dark text-white text-center">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Join Our Team</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          We are looking for consultants, not just coders. Build your career with Nexus Tech.
        </p>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
           <h2 className="text-3xl font-serif font-bold mb-12 text-center text-primary-dark">Current Openings</h2>
           
           <div className="space-y-4">
             {careers.map((job) => (
               <div key={job.slug} className="border border-border rounded-lg overflow-hidden transition-all duration-300 hover:border-accent-primary hover:shadow-md">
                 <button 
                   onClick={() => setExpanded(expanded === job.slug ? null : job.slug)}
                   className="w-full flex items-center justify-between p-6 bg-white text-left focus:outline-none"
                 >
                   <div>
                     <h3 className="text-xl font-bold text-primary-dark mb-1">{job.title}</h3>
                     <div className="flex gap-3 text-sm text-text-muted">
                        <span>{job.department}</span>
                        <span>•</span>
                        <span>{job.location}</span>
                        <span className="bg-bg-light text-primary-dark px-2 rounded font-medium text-xs flex items-center border border-gray-200">{job.experience}</span>
                     </div>
                   </div>
                   <ChevronDown className={`w-6 h-6 text-accent-primary transition-transform duration-300 ${expanded === job.slug ? 'rotate-180' : ''}`} />
                 </button>

                 <div className={`overflow-hidden transition-all duration-500 ease-in-out ${expanded === job.slug ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="p-6 pt-0 border-t border-gray-100 bg-gray-50/50">
                       <p className="text-text-secondary mb-6">{job.description}</p>
                       
                       <div className="mb-6">
                         <h4 className="font-bold mb-2">Key Responsibilities:</h4>
                         <ul className="list-disc pl-5 space-y-1 text-sm text-text-secondary">
                           {job.responsibilities.map(r => <li key={r}>{r}</li>)}
                         </ul>
                       </div>

                       <Link href={`/careers/${job.slug}`}>
                         <Button className="w-full sm:w-auto">View Full Details & Apply</Button>
                       </Link>
                    </div>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>
    </>
  );
}
