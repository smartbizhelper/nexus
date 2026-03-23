import { Metadata } from 'next';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { FadeInView } from '@/components/animations/FadeInView';
import { Button } from '@/components/ui/Button';
import { StructuredData } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'How We Work | SCLADE',
  description: 'Our structured advisory process: understand, define strategy, design technology, and support execution and scale.',
};

const steps = [
  {
    number: '01',
    title: 'Understand the Business & Technology Landscape',
    description: 'We immerse ourselves in your business context, market positioning, technology stack, and growth challenges. This deep understanding ensures every recommendation is grounded in reality.',
    duration: '1–2 weeks',
    deliverables: ['Business assessment', 'Technology audit', 'Market context analysis', 'Challenge mapping'],
  },
  {
    number: '02',
    title: 'Define Strategy & Execution Roadmap',
    description: 'We define a clear business strategy, technology direction, and execution roadmap — ensuring every decision is aligned with your growth goals and measurable outcomes.',
    duration: '2–3 weeks',
    deliverables: ['Business strategy document', 'Technology roadmap', 'Go-to-market plan', 'Milestone-based execution plan'],
  },
  {
    number: '03',
    title: 'Design or Guide Technology & Systems',
    description: 'We design the technology architecture, evaluate platforms and vendors, and guide your team through implementation decisions that support long-term scale.',
    duration: '2–4 weeks',
    deliverables: ['Architecture design', 'Vendor evaluation', 'System integration plan', 'Automation strategy'],
  },
  {
    number: '04',
    title: 'Support Execution & Scale',
    description: 'We stay engaged through the execution phase, providing hands-on advisory support, monitoring progress against milestones, and helping you adapt as you scale.',
    duration: 'Ongoing',
    deliverables: ['Execution support', 'Progress reviews', 'Scale advisory', 'Continuous optimisation'],
  },
];

export default function ProcessPage() {
  return (
    <>
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'How We Work | SCLADE',
          description: metadata.description,
        }}
      />

      {/* Hero */}
      <section className="bg-primary-dark text-white py-28">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <FadeInView direction="up">
            <span className="text-accent-primary font-bold uppercase tracking-widest text-xs mb-4 block">How We Work</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
              A structured advisory process designed for clarity and outcomes
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Practical, collaborative, and outcome-driven — from understanding your business to supporting execution at scale.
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
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">Ready to bring clarity to your business?</h2>
            <p className="text-white/60 mb-8 text-lg">Book a consultation and let&apos;s define what success looks like for your business.</p>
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
