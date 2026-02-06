export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || '';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('config', GA_TRACKING_ID, { page_path: url });
  }
};

interface GtagEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
}

export const event = ({ action, category, label, value }: GtagEvent) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value,
    });
  }
};

export const trackCTAClick = (ctaName: string, location: string) =>
  event({ action: 'cta_click', category: 'engagement', label: `${ctaName} - ${location}` });

export const trackFormSubmission = (formType: 'contact' | 'career' | 'newsletter') =>
  event({ action: 'form_submission', category: 'conversion', label: formType });

export const trackCaseStudyView = (slug: string) =>
  event({ action: 'case_study_view', category: 'engagement', label: slug });

export const trackServiceView = (slug: string) =>
  event({ action: 'service_view', category: 'engagement', label: slug });

export const trackJobView = (slug: string) =>
  event({ action: 'job_view', category: 'recruitment', label: slug });
