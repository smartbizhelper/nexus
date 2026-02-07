'use client';

import { useState, FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { submitToFormspree } from '@/lib/formspree';
import { toast } from '@/lib/toast';
import { Calendar, Clock, DollarSign, FileText, CheckCircle2 } from 'lucide-react';
import { services } from '@/data/services';

const BUDGET_RANGES = [
  'Under $10k',
  '$10k - $25k',
  '$25k - $50k',
  '$50k - $100k',
  '$100k+',
  'Not sure yet'
];

interface GetStartedFormProps {
  initialService?: string;
  onSuccess?: () => void;
}

export function GetStartedForm({ initialService, onSuccess }: GetStartedFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Add hidden metadata
    formData.append('_subject', `New Project Inquiry: ${formData.get('serviceType')}`);

    try {
      const result = await submitToFormspree('contact', formData);
      
      if (result.success) {
        setIsSuccess(true);
        toast.success('Project inquiry sent successfully!');
        if (onSuccess) {
          setTimeout(onSuccess, 3000); // Close modal after 3s
        }
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  // Get flat list of all services for the dropdown
  const allServices = services.flatMap(cat => cat.items.map(item => item.title));

  if (isSuccess) {
    return (
      <div className="text-center py-12 px-6">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold font-serif mb-4">Request Received!</h3>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Thank you for sharing your project details. Our team is reviewing your requirements and will reach out during your preferred time.
        </p>
        <Button onClick={onSuccess} variant="outline" className="w-full sm:w-auto">
          Close Window
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-semibold text-gray-700">Full Name</label>
          <input
            id="name"
            name="name"
            required
            type="text"
            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:bg-white focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all outline-none"
            placeholder="John Doe"
          />
        </div>
        
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-semibold text-gray-700">Work Email</label>
          <input
            id="email"
            name="email"
            required
            type="email"
            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:bg-white focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all outline-none"
            placeholder="john@company.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="serviceType" className="text-sm font-semibold text-gray-700">Service / Product Type</label>
        <select
          id="serviceType"
          name="serviceType"
          defaultValue={initialService || ''}
          required
          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:bg-white focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all outline-none appearance-none"
        >
          <option value="" disabled>Select a service...</option>
          {allServices.map(service => (
            <option key={service} value={service}>{service}</option>
          ))}
          <option value="Other">Other / Not sure</option>
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="description" className="text-sm font-semibold text-gray-700">Project Description</label>
        <textarea
          id="description"
          name="description"
          required
          rows={4}
          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:bg-white focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all outline-none resize-none"
          placeholder="Briefly describe what you want to build..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="budget" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-gray-400" />
            Estimated Budget
          </label>
          <select
            id="budget"
            name="budget"
            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:bg-white focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all outline-none"
          >
            <option value="">Select range...</option>
            {BUDGET_RANGES.map(range => (
              <option key={range} value={range}>{range}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="callbackTime" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            Preferred Call-back Time
          </label>
          <input
            id="callbackTime"
            name="callbackTime"
            type="text"
            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:bg-white focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all outline-none"
            placeholder="e.g. 2PM - 5PM EST"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="notes" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <FileText className="w-4 h-4 text-gray-400" />
          Additional Notes (Optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={2}
          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:bg-white focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all outline-none resize-none"
          placeholder="Any specific technologies or deadlines?"
        />
      </div>

      <div className="pt-2">
        <Button 
          type="submit" 
          size="lg" 
          className="w-full" 
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting Application...' : 'Send Project Inquiry'}
        </Button>
        <p className="text-xs text-gray-400 text-center mt-3">
          Your information is secure. We usually reply within 24 hours.
        </p>
      </div>
    </form>
  );
}
