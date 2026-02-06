import { notFound } from 'next/navigation';
import { services } from '@/data/services';
import { CTABanner } from '@/components/sections/CTABanner';
import { Button } from '@/components/ui/Button';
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
      <section className="pt-40 pb-20 bg-primary-dark text-white">
        <div className="container mx-auto px-4 max-w-7xl">
           <span className="text-accent-primary uppercase tracking-widest font-bold text-sm mb-4 block">
             {category.title}
           </span>
           <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8">
             {serviceItem.title}
           </h1>
           <p className="text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed">
             {serviceItem.description} We help ambitious enterprises engineer tailored software solutions that solve complex problems.
           </p>
           <Button size="lg">Get Started</Button>
        </div>
      </section>

      <section className="py-20 bg-white">
         <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-3xl font-serif font-bold mb-12">How we help</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg text-text-secondary leading-relaxed">
               <p>
                 In today's digital-first world, {serviceItem.title.toLowerCase()} is not just a support function—it's a competitive advantage. 
                 We bring deep technical expertise and a user-centric approach to every project.
               </p>
               <p>
                 Our team works as an extension of yours, ensuring total transparency and alignment with your business goals. 
                 From initial concept to final deployment and maintenance, we are with you every step of the way.
               </p>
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
