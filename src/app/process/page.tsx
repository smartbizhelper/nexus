import { Metadata } from 'next';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { FadeInView } from '@/components/animations/FadeInView';
import { Button } from '@/components/ui/Button';
import { StructuredData } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Our Process | Nexus Tech',
  description: 'How we work: from discovery to deployment, our proven 5-step process delivers results across 3000+ projects.',
};

const steps = [
  {
    number: '01',
    title: 'Discovery & Research',
    description: 'We immerse ourselves in your business goals, target audience, competitive landscape, and technical constraints to build a deep understanding before writing a single line of code.',
    duration: '1–2 weeks',
    deliverables: ['Project brief & scope', 'User personas', 'Competitive analysis', 'Technical audit'],
  },
  {
    number: '02',
    title: 'Strategy & Planning',
    description: 'We define the product roadmap, technical architecture, and design direction — ensuring every decision is aligned with measurable business outcomes.',
    duration: '2–3 weeks',
    deliverables: ['Product roadmap', 'System architecture', 'Wireframes', 'Sprint plan & milestones'],
  },
  {
    number: '03',
    title: 'Design & Prototyping',
    description: 'We create high-fidelity designs and interactive prototypes, validated through user testing to eliminate guesswork before development begins.',
    duration: '3–4 weeks',
    deliverables: ['UI designs', 'Interactive prototype', 'Design system tokens', 'Usability test results'],
  },
  {
    number: '04',
    title: 'Development & Testing',
    description: 'We build the product with clean, type-safe code, automated test suites, CI/CD pipelines, and bi-weekly demos so you see progress in real time.',
    duration: '6–12 weeks',
    deliverables: ['Production-ready code', 'Automated tests', 'API documentation', 'QA reports'],
  },
  {
    number: '05',
    title: 'Launch & Support',
    description: 'We deploy to production with zero-downtime strategies, configure monitoring & analytics, and provide ongoing support to optimise performance post-launch.',
    duration: 'Ongoing',
    deliverables: ['Production deployment', 'Training & handoff', 'Support SLA', 'Analytics dashboard'],
  },
];

export default function ProcessPage() {
  return (
    <>
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Our Process | Nexus Tech',
          description: metadata.description,
        }}
      />

      {/* Hero */}
      <section className="bg-primary-dark text-white py-28">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <FadeInView direction="up">
            <span className="text-accent-primary font-bold uppercase tracking-widest text-xs mb-4 block">How We Work</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
              A proven process refined over 3,000+ projects
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Transparent, collaborative, and results-driven — from day one to post-launch and beyond.
            </p>
          </FadeInView>
        </div>
      </section>

      {/* Steps */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl space-y-24">
          {steps.map((step, i) => (
            <FadeInView key={step.number} direction="up" delay={i * 0.05}>
              <div className="grid md:grid-cols-[140px_1fr] gap-10 items-start">
                {/* Number + duration */}
                <div>
                  <div className="text-6xl font-bold text-accent-primary font-serif">{step.number}</div>
                  <div className="text-sm text-text-muted mt-2 font-medium">{step.duration}</div>
                </div>

                {/* Content */}
                <div>
                  <h2 className="text-3xl font-bold text-primary-dark dark:text-white mb-4">{step.title}</h2>
                  <p className="text-lg text-text-secondary dark:text-text-light mb-8 leading-relaxed">{step.description}</p>

                  <div>
                    <h3 className="font-semibold text-primary-dark dark:text-white mb-3 text-sm uppercase tracking-wider">Deliverables</h3>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {step.deliverables.map(d => (
                        <li key={d} className="flex items-center gap-2 text-text-secondary dark:text-text-light">
                          <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </FadeInView>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-dark py-20">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <FadeInView direction="up">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">Ready to start your project?</h2>
            <p className="text-white/60 mb-8 text-lg">Book a free discovery call and let&apos;s map out what success looks like for you.</p>
            <Link href="/contact">
              <Button size="lg" className="gap-2">
                Get in Touch <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </FadeInView>
        </div>
      </section>
    </>
  );
}
