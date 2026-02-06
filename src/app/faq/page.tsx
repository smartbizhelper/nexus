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
        q: 'What types of projects do you take on?',
        a: 'We specialise in web applications, mobile apps, cloud platforms, AI/ML solutions, and digital transformation projects. From MVPs for startups to enterprise-scale platforms, we adapt our approach to your goals.',
      },
      {
        q: 'What is your typical project timeline?',
        a: 'Projects range from 6 weeks for MVPs to 6+ months for enterprise platforms. We provide detailed timeline estimates during our free discovery call after understanding your scope and requirements.',
      },
      {
        q: 'Do you work with startups or only enterprises?',
        a: 'Both. We have dedicated engagement models for each — from lean startup sprints to enterprise retainers with dedicated teams. About 40% of our work is with early-stage companies.',
      },
    ],
  },
  {
    category: 'Process & Communication',
    questions: [
      {
        q: 'How do you handle project communication?',
        a: 'We use Slack for daily communication, provide bi-weekly sprint demos, and assign a dedicated project manager to every engagement. You will always know what is happening and what is coming next.',
      },
      {
        q: 'Can we hire your team on a retainer basis?',
        a: 'Yes. We offer flexible engagement models including fixed-price projects, dedicated team retainers, and staff augmentation — so you can scale up or down as needed.',
      },
      {
        q: 'What tools and technologies do you use?',
        a: 'Our core stack includes Next.js, React, Node.js, TypeScript, Python, and cloud platforms (AWS, GCP, Azure). We choose the best tools for each project rather than forcing a single stack.',
      },
    ],
  },
  {
    category: 'Pricing & Engagement',
    questions: [
      {
        q: 'How do you price projects?',
        a: 'We offer three models: fixed-price (for well-scoped projects), time & materials (for evolving requirements), and dedicated team (monthly retainer). We are transparent about costs from day one.',
      },
      {
        q: 'Do you offer free consultations?',
        a: 'Absolutely. We provide a complimentary 30-minute discovery call to understand your needs, discuss feasibility, and propose the best approach — no strings attached.',
      },
      {
        q: 'What is your payment structure?',
        a: 'Typically 30% upfront, 40% at mid-project milestone, and 30% at launch. For retainers, billing is monthly. We are flexible and happy to discuss arrangements that suit your cash flow.',
      },
    ],
  },
  {
    category: 'Post-Launch',
    questions: [
      {
        q: 'Do you provide ongoing support after launch?',
        a: 'Yes. We offer maintenance and support packages ranging from basic (bug fixes and security patches) to premium (24/7 monitoring, feature development, and performance optimisation).',
      },
      {
        q: 'Who owns the code and intellectual property?',
        a: 'You do. All code, designs, and assets produced during the engagement are your property. We transfer everything at project completion along with full documentation.',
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
            <p className="text-text-muted mb-8">Book a free 30-minute call and we&apos;ll answer everything in person.</p>
            <Link href="/contact">
              <Button size="lg">Get in Touch</Button>
            </Link>
          </FadeInView>
        </div>
      </section>
    </>
  );
}
