import { notFound } from 'next/navigation';
import { careers } from '@/data/careers';
import { CareerForm } from '@/components/forms/CareerForm';
import { StructuredData } from '@/components/seo/StructuredData';
import { generateJobPostingSchema } from '@/lib/structuredData';

export async function generateStaticParams() {
  return careers.map((job) => ({
    slug: job.slug,
  }));
}

export default async function JobDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = careers.find((j) => j.slug === slug);

  if (!job) return notFound();

  const jobSchema = generateJobPostingSchema(slug);

  return (
    <>
      {jobSchema && <StructuredData data={jobSchema} />}
      <section className="pt-32 pb-20 bg-primary-dark text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
           <span className="inline-block bg-accent-primary text-primary-dark font-bold px-3 py-1 rounded-full text-sm mb-6">
              {job.type}
           </span>
           <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">
             {job.title}
           </h1>
           <p className="text-xl text-white/70">
             {job.department} • {job.location}
           </p>
        </div>
      </section>

      <section className="py-20 bg-white">
         <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg text-text-secondary mx-auto mb-16">
               <h3 className="text-primary-dark">About the Role</h3>
               <p>{job.description}</p>
               
               <h3 className="text-primary-dark">Responsibilities</h3>
               <ul>
                 {job.responsibilities.map(r => <li key={r}>{r}</li>)}
               </ul>

               <h3 className="text-primary-dark">Requirements</h3>
               <ul>
                 {job.requirements.map(r => <li key={r}>{r}</li>)}
               </ul>
            </div>

            <div className="bg-bg-light p-8 rounded-lg border-t-4 border-accent-primary">
               <h2 className="text-2xl font-serif font-bold text-center mb-8">Apply for this position</h2>
               <CareerForm jobTitle={job.title} />
            </div>
         </div>
      </section>
    </>
  );
}
