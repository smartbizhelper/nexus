'use client';

import { Button } from '../ui/Button';

export function CareerForm({ jobTitle }: { jobTitle: string }) {
  return (
    <form 
      action="https://formspree.io/f/YOUR_FORM_ID" 
      method="POST"
      className="space-y-6 max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg border border-border"
    >
      <input type="hidden" name="role" value={jobTitle} />
      {/* Formspree: auto-response subject & redirect */}
      <input type="hidden" name="_subject" value={`Application received — ${jobTitle}`} />
      <input type="hidden" name="_next" value="/thank-you" />
      <input type="hidden" name="_template" value="table" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
           <label className="block text-sm font-bold text-primary-dark mb-2">Full Name *</label>
           <input type="text" name="name" required className="w-full bg-bg-light border border-gray-300 rounded px-4 py-2 focus:border-accent-primary focus:outline-none" />
        </div>
        <div>
           <label className="block text-sm font-bold text-primary-dark mb-2">Email *</label>
           <input type="email" name="email" required className="w-full bg-bg-light border border-gray-300 rounded px-4 py-2 focus:border-accent-primary focus:outline-none" />
        </div>
      </div>

      <div>
         <label className="block text-sm font-bold text-primary-dark mb-2">Phone</label>
         <input type="tel" name="phone" className="w-full bg-bg-light border border-gray-300 rounded px-4 py-2 focus:border-accent-primary focus:outline-none" />
      </div>

      <div>
         <label className="block text-sm font-bold text-primary-dark mb-2">LinkedIn URL</label>
         <input type="url" name="linkedin" className="w-full bg-bg-light border border-gray-300 rounded px-4 py-2 focus:border-accent-primary focus:outline-none" />
      </div>

      <div>
         <label className="block text-sm font-bold text-primary-dark mb-2">Resume / Portfolio</label>
         <p className="text-sm text-text-muted mb-2">Please email your resume to talent@nexustech.com and reference this application.</p>
      </div>

      <div>
         <label className="block text-sm font-bold text-primary-dark mb-2">Why you?</label>
         <textarea name="message" rows={4} className="w-full bg-bg-light border border-gray-300 rounded px-4 py-2 focus:border-accent-primary focus:outline-none"></textarea>
      </div>

      <Button type="submit" size="lg" className="w-full">Submit Application</Button>
    </form>
  );
}
