'use client';

import { Button } from '../ui/Button';

export function ContactForm() {
  return (
    <form 
      action="https://formspree.io/f/YOUR_FORM_ID" 
      method="POST"
      className="bg-white p-8 rounded-lg shadow-lg border border-border"
    >
      {/* Formspree: auto-response subject & redirect */}
      <input type="hidden" name="_subject" value="Thanks for contacting Nexus Tech — we'll be in touch!" />
      <input type="hidden" name="_next" value="/thank-you" />
      <input type="hidden" name="_template" value="table" />
      <div className="space-y-6">
        <div>
           <label className="block text-sm font-bold text-primary-dark mb-2">Business Email *</label>
           <input type="email" name="email" required className="w-full bg-bg-light border border-gray-300 rounded px-4 py-3 focus:border-accent-primary focus:outline-none" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div>
              <label className="block text-sm font-bold text-primary-dark mb-2">Company Name *</label>
              <input type="text" name="company" required className="w-full bg-bg-light border border-gray-300 rounded px-4 py-3 focus:border-accent-primary focus:outline-none" />
           </div>
           <div>
              <label className="block text-sm font-bold text-primary-dark mb-2">Your Name *</label>
              <input type="text" name="name" required className="w-full bg-bg-light border border-gray-300 rounded px-4 py-3 focus:border-accent-primary focus:outline-none" />
           </div>
        </div>

        <div>
           <label className="block text-sm font-bold text-primary-dark mb-2">Phone Number</label>
           <input type="tel" name="phone" className="w-full bg-bg-light border border-gray-300 rounded px-4 py-3 focus:border-accent-primary focus:outline-none" />
        </div>

        <div>
           <label className="block text-sm font-bold text-primary-dark mb-2">What challenges are you looking to solve?</label>
           <textarea name="message" rows={4} className="w-full bg-bg-light border border-gray-300 rounded px-4 py-3 focus:border-accent-primary focus:outline-none"></textarea>
        </div>

        <div>
           <label className="block text-sm font-bold text-primary-dark mb-3">Primary Goals</label>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {['Increase efficiency', 'Improve brand visibility', 'Expand customer base', 'Reduce costs', 'Enhance digital experience', 'Increase conversions'].map(goal => (
                 <label key={goal} className="flex items-center gap-3 p-3 border border-gray-200 rounded cursor-pointer hover:bg-bg-light">
                    <input type="checkbox" name="goals" value={goal} className="w-4 h-4 text-accent-primary border-gray-300 rounded focus:ring-accent-primary" />
                    <span className="text-sm text-text-secondary">{goal}</span>
                 </label>
              ))}
           </div>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
           <input type="checkbox" name="terms" required className="w-4 h-4 text-accent-primary border-gray-300 rounded focus:ring-accent-primary" />
           <span className="text-sm text-text-muted">I agree to the <a href="/terms-of-service" className="text-accent-primary hover:underline">terms</a> and <a href="/privacy-policy" className="text-accent-primary hover:underline">privacy policy</a>.</span>
        </div>

        <Button type="submit" size="lg" className="w-full">Send Message</Button>
      </div>
    </form>
  );
}
