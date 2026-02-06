'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '../ui/Button';
import { submitToFormspree } from '@/lib/formspree';
import { toast } from '@/lib/toast';

export function CareerForm({ jobTitle }: { jobTitle: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append('role', jobTitle);

    try {
      await submitToFormspree('career', formData);
      toast.success('Application submitted! We\'ll review and reach out soon.');
      form.reset();
    } catch {
      toast.error('Something went wrong. Please try again or email talent@nexustech.com.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form 
      onSubmit={handleSubmit}
      className="space-y-6 max-w-2xl mx-auto bg-card-bg p-8 rounded-lg shadow-lg border border-border"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
           <label className="block text-sm font-bold text-text-primary mb-2">Full Name *</label>
           <input type="text" name="name" required className="w-full bg-bg-light border border-border rounded px-4 py-2 text-text-primary focus:border-accent-primary focus:outline-none" />
        </div>
        <div>
           <label className="block text-sm font-bold text-text-primary mb-2">Email *</label>
           <input type="email" name="email" required className="w-full bg-bg-light border border-border rounded px-4 py-2 text-text-primary focus:border-accent-primary focus:outline-none" />
        </div>
      </div>

      <div>
         <label className="block text-sm font-bold text-text-primary mb-2">Phone</label>
         <input type="tel" name="phone" className="w-full bg-bg-light border border-border rounded px-4 py-2 text-text-primary focus:border-accent-primary focus:outline-none" />
      </div>

      <div>
         <label className="block text-sm font-bold text-text-primary mb-2">LinkedIn URL</label>
         <input type="url" name="linkedin" className="w-full bg-bg-light border border-border rounded px-4 py-2 text-text-primary focus:border-accent-primary focus:outline-none" />
      </div>

      <div>
         <label className="block text-sm font-bold text-text-primary mb-2">Resume / Portfolio</label>
         <p className="text-sm text-text-muted mb-2">Please email your resume to talent@nexustech.com and reference this application.</p>
      </div>

      <div>
         <label className="block text-sm font-bold text-text-primary mb-2">Why you?</label>
         <textarea name="message" rows={4} className="w-full bg-bg-light border border-border rounded px-4 py-2 text-text-primary focus:border-accent-primary focus:outline-none"></textarea>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting…' : 'Submit Application'}
      </Button>
    </form>
  );
}
