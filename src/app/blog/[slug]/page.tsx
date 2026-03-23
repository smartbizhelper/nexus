import { notFound } from 'next/navigation';
import Image from 'next/image';
import { blogPosts } from '@/data/blogPosts';
import { CTABanner } from '@/components/sections/CTABanner';
import { StructuredData } from '@/components/seo/StructuredData';
import { generateBlogPostSchema } from '@/lib/structuredData';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return notFound();

  const blogSchema = generateBlogPostSchema(slug);

  return (
    <>
      {blogSchema && <StructuredData data={blogSchema} />}
      <section className="pt-32 pb-20 bg-primary-dark text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
           <div className="flex items-center justify-center gap-4 text-sm font-bold tracking-wider text-accent-primary mb-6">
              <span>{post.type.toUpperCase()}</span>
              <span className="text-white/30">•</span>
              <span>{post.readTime}</span>
           </div>
           
           <h1 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
             {post.title}
           </h1>
           
           <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden relative">
                 {/* Author placeholder */}
                 <div className="absolute inset-0 bg-accent-primary/20" />
              </div>
              <div className="text-left">
                 <div className="text-sm font-bold">SCLADE Team</div>
                 <div className="text-xs text-white/50">{post.date}</div>
              </div>
           </div>
        </div>
      </section>

      <section className="relative -mt-10 mb-20 px-4">
         <div className="container mx-auto max-w-5xl">
            <div className="relative aspect-[21/9] rounded-lg overflow-hidden shadow-2xl">
               <Image 
                 src={post.image} 
                 alt={post.title} 
                 fill 
                 className="object-cover"
                 priority
               />
            </div>
         </div>
      </section>

      <article className="pb-20">
         <div className="container mx-auto px-4 max-w-3xl prose prose-lg prose-headings:font-serif prose-headings:font-bold prose-a:text-accent-primary hover:prose-a:text-accent-hover">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
         </div>
      </article>

      <CTABanner />
    </>
  );
}
