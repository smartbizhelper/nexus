'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '../ui/Button';
import { submitToFormspree } from '@/lib/formspree';
import { toast } from '@/lib/toast';

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      await submitToFormspree('contact', formData);
      toast.success('Message sent! We\'ll get back to you within 24 hours.');
      form.reset();
    } catch {
      toast.error('Something went wrong. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form 
      onSubmit={handleSubmit}
      className="bg-card-bg p-8 rounded-lg shadow-lg border border-border"
    >
      <div className="space-y-6">
        <div>
           <label className="block text-sm font-bold text-text-primary mb-2">Business Email *</label>
           <input type="email" name="email" required className="w-full bg-bg-light border border-border rounded px-4 py-3 text-text-primary focus:border-accent-primary focus:outline-none" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div>
              <label className="block text-sm font-bold text-text-primary mb-2">Company Name *</label>
              <input type="text" name="company" required className="w-full bg-bg-light border border-border rounded px-4 py-3 text-text-primary focus:border-accent-primary focus:outline-none" />
           </div>
           <div>
              <label className="block text-sm font-bold text-text-primary mb-2">Your Name *</label>
              <input type="text" name="name" required className="w-full bg-bg-light border border-border rounded px-4 py-3 text-text-primary focus:border-accent-primary focus:outline-none" />
           </div>
        </div>

        <div>
           <label className="block text-sm font-bold text-text-primary mb-2">Phone Number</label>
           <input type="tel" name="phone" className="w-full bg-bg-light border border-border rounded px-4 py-3 text-text-primary focus:border-accent-primary focus:outline-none" />
        </div>

        <div>
           <label className="block text-sm font-bold text-text-primary mb-2">What challenges are you looking to solve?</label>
           <textarea name="message" rows={4} className="w-full bg-bg-light border border-border rounded px-4 py-3 text-text-primary focus:border-accent-primary focus:outline-none"></textarea>
        </div>

        <div>
           <label className="block text-sm font-bold text-text-primary mb-3">Primary Goals</label>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {['Increase efficiency', 'Improve brand visibility', 'Expand customer base', 'Reduce costs', 'Enhance digital experience', 'Increase conversions'].map(goal => (
                 <label key={goal} className="flex items-center gap-3 p-3 border border-border rounded cursor-pointer hover:bg-bg-light">
                    <input type="checkbox" name="goals" value={goal} className="w-4 h-4 text-accent-primary border-border rounded focus:ring-accent-primary" />
                    <span className="text-sm text-text-secondary">{goal}</span>
                 </label>
              ))}
           </div>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-border">
           <input type="checkbox" name="terms" required className="w-4 h-4 text-accent-primary border-border rounded focus:ring-accent-primary" />
           <span className="text-sm text-text-muted">I agree to the <a href="/terms-of-service" className="text-accent-primary hover:underline">terms</a> and <a href="/privacy-policy" className="text-accent-primary hover:underline">privacy policy</a>.</span>
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send Message'}
        </Button>
      </div>
    </form>
  );
}
