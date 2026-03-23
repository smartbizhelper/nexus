'use client';

import { Button } from '../ui/Button';

export function Newsletter() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-full">
      <div>
        <h3 className="text-xl font-serif font-bold text-white mb-2">Subscribe to our newsletter</h3>
        <p className="text-gray-400 text-sm">Get the latest insights on business strategy, technology, and growth delivered to your inbox.</p>
      </div>
      <form 
        action="https://formspree.io/f/YOUR_FORM_ID" 
        method="POST"
        className="flex w-full md:w-auto gap-2"
      >
        <input 
          type="email" 
          name="email"
          placeholder="Enter your email" 
          required
          className="bg-white/5 border border-white/20 rounded px-4 py-2 text-white placeholder:text-gray-500 w-full md:w-80 focus:outline-none focus:border-accent-primary"
        />
        <Button type="submit" variant="primary">Subscribe</Button>
      </form>
    </div>
  );
}
