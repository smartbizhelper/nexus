'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageCircleQuestion } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { FadeInView } from '@/components/animations/FadeInView';
import { StructuredData } from '@/components/seo/StructuredData';
import { generateFAQSchema } from '@/lib/structuredData';

/* ------------------------------------------------------------------ */
/*  FAQ Data                                                           */
/* ------------------------------------------------------------------ */
const faqCategories = [
  {
    category: 'General',
    questions: [
      {
        q: 'What kind of businesses does SCLADE work with?',
        a: 'We work primarily with startups, scale-ups, and SMEs across technology, fintech, healthtech, SaaS, and consumer digital sectors. Whether you are pre-revenue or scaling rapidly, we tailor our advisory to your stage and goals.',
      },
      {
        q: 'What services does SCLADE offer?',
        a: 'SCLADE provides Business Strategy & Planning, Technology & Digital Advisory, Operations & Process Optimization, Financial Planning & Modelling, and Fundraising Advisory. We combine strategic thinking with hands-on execution.',
      },
      {
        q: 'How is SCLADE different from a traditional consultancy?',
        a: 'We are founder-centric, execution-focused, and outcome-driven. Unlike large consultancies that deliver reports and leave, we work alongside you to implement strategy, build technology solutions, and achieve measurable results.',
      },
    ],
  },
  {
    category: 'Engagement & Process',
    questions: [
      {
        q: 'What does a typical engagement look like?',
        a: 'Every engagement starts with a discovery call to understand your business and challenges. We then propose a tailored plan covering strategy, milestones, and deliverables. Engagements can range from a focused 4-week sprint to a long-term advisory retainer.',
      },
      {
        q: 'Can we engage SCLADE on a retainer basis?',
        a: 'Yes. We offer flexible retainer models that give you ongoing access to our advisory team for strategy, technology decisions, financial planning, or fundraising support. This is ideal for growing companies that need a trusted partner on call.',
      },
      {
        q: 'How do you handle communication and updates?',
        a: 'We assign a dedicated advisory lead to every engagement. You will receive regular progress updates, milestone reviews, and direct access via Slack, email, or scheduled calls. Transparency is a core principle.',
      },
    ],
  },
  {
    category: 'Pricing & Getting Started',
    questions: [
      {
        q: 'How does SCLADE price its services?',
        a: 'We offer project-based pricing for defined scopes, retainer plans for ongoing advisory, and success-fee arrangements for fundraising mandates. We are transparent about costs from the first conversation.',
      },
      {
        q: 'Do you offer a free consultation?',
        a: 'Yes. We provide a complimentary 30-minute discovery call where we learn about your business, discuss challenges, and outline how we can help — no commitment required.',
      },
      {
        q: 'How quickly can we get started?',
        a: 'Most engagements kick off within one to two weeks of the initial call. For urgent needs, we can fast-track onboarding and begin delivering value within days.',
      },
    ],
  },
  {
    category: 'Results & Outcomes',
    questions: [
      {
        q: 'What kind of outcomes can we expect?',
        a: 'Outcomes depend on the engagement type. Typical results include refined business models, technology roadmaps, operational cost savings, investor-ready financial models, and successful fundraising closes. We measure success by your growth.',
      },
      {
        q: 'Do you share case studies or references?',
        a: 'Yes. We have published case studies on our Work page and can provide references from previous clients upon request. Our track record speaks to consistent, measurable impact.',
      },
    ],
  },
];

// Flatten for schema
const allQA = faqCategories.flatMap(c =>
  c.questions.map(q => ({ question: q.q, answer: q.a }))
);

/* ------------------------------------------------------------------ */
/*  Accordion Item                                                     */
/* ------------------------------------------------------------------ */
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border dark:border-gray-700">
      <button
        onClick={() => setOpen(!open)}
        className="w-full py-5 flex items-center justify-between text-left group transition-colors"
        aria-expanded={open}
      >
        <span className="font-semibold text-primary-dark dark:text-white pr-8 group-hover:text-accent-primary transition-colors">
          {question}
        </span>
        {open ? (
          <Minus className="w-5 h-5 flex-shrink-0 text-accent-primary" />
        ) : (
          <Plus className="w-5 h-5 flex-shrink-0 text-text-muted group-hover:text-accent-primary transition-colors" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-text-secondary dark:text-text-light leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function FAQPage() {
  return (
    <>
      <StructuredData data={generateFAQSchema(allQA)} />

      {/* Hero */}
      <section className="bg-primary-dark text-white py-28">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <FadeInView direction="up">
            <div className="w-16 h-16 bg-accent-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <MessageCircleQuestion className="w-8 h-8 text-accent-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-white/60 text-lg">
              Can&apos;t find what you&apos;re looking for?{' '}
              <Link href="/contact" className="text-accent-primary hover:underline">Contact us directly</Link>.
            </p>
          </FadeInView>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl space-y-16">
          {faqCategories.map((cat, i) => (
            <FadeInView key={cat.category} direction="up" delay={i * 0.05}>
              <h2 className="text-2xl font-bold text-primary-dark dark:text-white mb-6 font-serif">{cat.category}</h2>
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-8 shadow-sm border border-border dark:border-gray-700">
                {cat.questions.map(faq => (
                  <FAQItem key={faq.q} question={faq.q} answer={faq.a} />
                ))}
              </div>
            </FadeInView>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-section-alt dark:bg-gray-900 py-16">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <FadeInView direction="up">
            <h2 className="text-2xl font-serif font-bold text-primary-dark dark:text-white mb-4">Still have questions?</h2>
            <p className="text-text-muted mb-8">Book a free 30-minute discovery call and we&apos;ll answer everything in person.</p>
            <Link href="/contact">
              <Button size="lg">Get in Touch</Button>
            </Link>
          </FadeInView>
        </div>
      </section>
    </>
  );
}
