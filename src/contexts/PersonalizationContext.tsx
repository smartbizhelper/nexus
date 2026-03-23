'use client';

import { createContext, useContext, useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */
interface PersonalizationData {
  visitCount: number;
  lastVisit: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  viewedCaseStudies: string[];
  viewedServices: string[];
}

interface PersonalizationContextType {
  data: PersonalizationData;
  isReturningVisitor: boolean;
  trackPageView: (type: 'case-study' | 'service', slug: string) => void;
  incrementVisit: () => void;
}

const STORAGE_KEY = 'sclade_personalization';

const defaultData: PersonalizationData = {
  visitCount: 0,
  lastVisit: null,
  utmSource: null,
  utmMedium: null,
  utmCampaign: null,
  viewedCaseStudies: [],
  viewedServices: [],
};

const PersonalizationContext = createContext<PersonalizationContextType | undefined>(undefined);

/* ------------------------------------------------------------------ */
/*  Inner component that reads searchParams (needs Suspense)           */
/* ------------------------------------------------------------------ */
function UTMTracker({ onUTM }: { onUTM: (s: string | null, m: string | null, c: string | null) => void }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const src = searchParams.get('utm_source');
    const med = searchParams.get('utm_medium');
    const cam = searchParams.get('utm_campaign');
    if (src || med || cam) onUTM(src, med, cam);
  }, [searchParams, onUTM]);

  return null;
}

/* ------------------------------------------------------------------ */
/*  Provider                                                           */
/* ------------------------------------------------------------------ */
export function PersonalizationProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PersonalizationData>(defaultData);
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setData(JSON.parse(stored));
    } catch { /* noop */ }
    setMounted(true);
  }, []);

  // Persist on change
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data, mounted]);

  const handleUTM = (src: string | null, med: string | null, cam: string | null) => {
    setData(prev => ({
      ...prev,
      utmSource: src ?? prev.utmSource,
      utmMedium: med ?? prev.utmMedium,
      utmCampaign: cam ?? prev.utmCampaign,
    }));
  };

  const trackPageView = (type: 'case-study' | 'service', slug: string) => {
    setData(prev => {
      const key = type === 'case-study' ? 'viewedCaseStudies' : 'viewedServices';
      if (prev[key].includes(slug)) return prev;
      return { ...prev, [key]: [...prev[key], slug] };
    });
  };

  const incrementVisit = () => {
    setData(prev => ({
      ...prev,
      visitCount: prev.visitCount + 1,
      lastVisit: new Date().toISOString(),
    }));
  };

  return (
    <PersonalizationContext.Provider
      value={{ data, isReturningVisitor: data.visitCount > 1, trackPageView, incrementVisit }}
    >
      <Suspense fallback={null}>
        <UTMTracker onUTM={handleUTM} />
      </Suspense>
      {children}
    </PersonalizationContext.Provider>
  );
}

/**
 * Access personalization data and helpers.
 * Must be used within a PersonalizationProvider.
 */
export function usePersonalization() {
  const ctx = useContext(PersonalizationContext);
  if (!ctx) throw new Error('usePersonalization must be used within PersonalizationProvider');
  return ctx;
}
