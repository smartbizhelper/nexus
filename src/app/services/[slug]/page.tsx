import { notFound } from 'next/navigation';
import Image from 'next/image';
import { services } from '@/data/services';
import { CTABanner } from '@/components/sections/CTABanner';
import { GetStartedButton } from '@/components/interactions/GetStartedButton';
import { CheckCircle2 } from 'lucide-react';
import { StructuredData } from '@/components/seo/StructuredData';
import { generateServiceSchema } from '@/lib/structuredData';

export async function generateStaticParams() {
  const params: { slug: string }[] = [];
  services.forEach(cat => {
    cat.items.forEach(item => {
      params.push({ slug: item.slug });
    });
  });
  return params;
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // Find service item
  let serviceItem: any = null;
  let category: any = null;

  for (const cat of services) {
    const found = cat.items.find(i => i.slug === slug);
    if (found) {
      serviceItem = found;
      category = cat;
      break;
    }
  }

  if (!serviceItem) return notFound();

  return (
    <>
      <StructuredData data={generateServiceSchema(serviceItem.title, serviceItem.description)} />
      <section className="pt-40 pb-20 bg-primary-dark text-white relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
           <span className="text-accent-primary uppercase tracking-widest font-bold text-sm mb-4 block animate-fade-in">
             {category.title}
           </span>
           <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 animate-slide-up">
             {serviceItem.title}
           </h1>
           <p className="text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed animate-slide-up delay-100">
             {serviceItem.description} We help ambitious enterprises engineer tailored software solutions that solve complex problems.
           </p>
           <GetStartedButton serviceTitle={serviceItem.title} className="animate-fade-in delay-200" />
        </div>
      </section>

      <section className="py-20 bg-white">
         <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-3xl font-serif font-bold mb-12">How we help</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
               <div className="text-lg text-text-secondary leading-relaxed space-y-6">
                 <p>
                   In today's digital-first world, {serviceItem.title.toLowerCase()} is not just a support function—it's a competitive advantage. 
                   We bring deep technical expertise and a user-centric approach to every project.
                 </p>
                 <p>
                   Our team works as an extension of yours, ensuring total transparency and alignment with your business goals. 
                   From initial concept to final deployment and maintenance, we are with you every step of the way.
                 </p>
                 <ul className="space-y-4 mt-8">
                   {serviceItem.features?.map((feature: string) => (
                     <li key={feature} className="flex items-center gap-3">
                       <CheckCircle2 className="w-5 h-5 text-accent-primary" />
                       <span className="font-medium text-gray-900">{feature}</span>
                     </li>
                   ))}
                 </ul>
               </div>
               {serviceItem.image && (
                 <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video w-full">
                   <Image 
                     src={serviceItem.image} 
                     alt={serviceItem.title} 
                     fill
                     className="object-cover hover:scale-105 transition-transform duration-700"
                     sizes="(max-width: 768px) 100vw, 50vw"
                     priority
                   />
                 </div>
               )}
            </div>
         </div>
      </section>

      <section className="py-20 bg-bg-light">
         <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-3xl font-serif font-bold mb-16 text-center">Our Process</h2>
            <div className="relative">
               {/* Line */}
               <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-300 -translate-y-1/2 z-0" />
               
               <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                  {['Discovery', 'Design', 'Development', 'Deployment'].map((step, i) => (
                    <div key={step} className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm text-center">
                       <div className="w-12 h-12 bg-accent-primary text-black rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4 relative z-20">
                          {i + 1}
                       </div>
                       <h3 className="font-bold text-lg mb-2">{step}</h3>
                       <p className="text-sm text-text-muted">Rigorous {step.toLowerCase()} ensuring quality and alignment.</p>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      <CTABanner />
    </>
  );
}
