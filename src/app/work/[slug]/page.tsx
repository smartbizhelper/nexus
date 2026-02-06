import { notFound } from 'next/navigation';
import Image from 'next/image';
import { caseStudies } from '@/data/caseStudies';
import { CTABanner } from '@/components/sections/CTABanner';
import { Button } from '@/components/ui/Button';

export async function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) return notFound();

  return (
    <>
      <section className="pt-32 pb-20 bg-primary-dark text-white">
        <div className="container mx-auto px-4 max-w-7xl">
           <div className="flex flex-wrap gap-4 mb-6">
             <span className="bg-accent-primary text-primary-darker px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">
               {study.category}
             </span>
             <span className="border border-white/20 text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">
               {study.industry}
             </span>
           </div>
           
           <h1 className="text-4xl md:text-6xl font-serif font-bold mb-8 max-w-4xl">
             {study.title}
           </h1>
           <p className="text-xl text-white/70 max-w-2xl mb-12">
             {study.description}
           </p>

           <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-2xl border border-white/10">
              <Image 
                src={study.image} 
                alt={study.title} 
                fill 
                className="object-cover"
                priority
              />
           </div>
        </div>
      </section>

      <section className="py-20 bg-white">
         <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-16">
               <div className="lg:w-1/3">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted mb-6">Key Statistics</h3>
                  <div className="space-y-8">
                     {study.results.map((res: any) => (
                       <div key={res.label} className="border-l-2 border-accent-primary pl-6">
                          <div className="text-4xl font-serif font-bold text-primary-dark mb-1">{res.value}</div>
                          <div className="text-sm text-text-secondary font-medium">{res.label}</div>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="lg:w-2/3">
                  <h2 className="text-3xl font-serif font-bold mb-6">The Challenge</h2>
                  <div className="prose prose-lg text-text-secondary mb-12">
                     <p>The client faced significant hurdles in scaling their existing solution.</p>
                     <ul className="list-disc pl-5 space-y-2 mt-4">
                        {study.challenge.map((c: string, i: number) => (
                           <li key={i}>{c}</li>
                        ))}
                     </ul>
                  </div>

                  <h2 className="text-3xl font-serif font-bold mb-6">Our Solution</h2>
                  <div className="prose prose-lg text-text-secondary mb-12">
                     <p>{study.solution}</p>
                     <p>
                        We adopted a rigorous approach starting with discovery and research, moving into iterative design and development. 
                        By leveraging the latest technologies, we ensured the solution was future-proof and scalable.
                     </p>
                  </div>

                  <div className="bg-bg-light p-8 rounded-lg border-l-4 border-accent-primary my-12">
                     <p className="font-serif italic text-xl text-primary-dark mb-4">"{study.testimonial.quote}"</p>
                     <div>
                        <div className="font-bold">{study.testimonial.author}</div>
                        <div className="text-sm text-text-muted">{study.testimonial.role}</div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      <CTABanner />
    </>
  );
}
