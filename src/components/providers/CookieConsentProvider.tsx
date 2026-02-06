'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import { Cookie, Settings, Shield, BarChart3, Zap, Megaphone, X } from 'lucide-react';
import {
  CookiePreferences,
  defaultPreferences,
  getCookiePreferences,
  setCookiePreferences,
} from '@/lib/cookies';

interface CookieConsentContextType {
  consent: CookiePreferences;
  hasUserConsented: boolean;
  showBanner: boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  updateConsent: (prefs: CookiePreferences) => void;
  openSettings: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextType | undefined>(undefined);

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<CookiePreferences>(defaultPreferences);
  const [hasUserConsented, setHasUserConsented] = useState(true); // default true so banner doesn't flash
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [localConsent, setLocalConsent] = useState<CookiePreferences>(defaultPreferences);

  useEffect(() => {
    const saved = getCookiePreferences();
    if (saved) {
      setConsent(saved);
      setHasUserConsented(true);
      setShowBanner(false);
    } else {
      setHasUserConsented(false);
      setShowBanner(true);
    }
  }, []);

  const persistConsent = (prefs: CookiePreferences) => {
    const final = { ...prefs, necessary: true };
    setConsent(final);
    setCookiePreferences(final);
    setHasUserConsented(true);
    setShowBanner(false);
    setShowModal(false);
  };

  const acceptAll = () =>
    persistConsent({ necessary: true, functional: true, analytics: true, marketing: true });

  const rejectAll = () => persistConsent(defaultPreferences);

  const updateConsent = (prefs: CookiePreferences) => persistConsent(prefs);

  const openSettings = () => {
    setLocalConsent(consent);
    setShowModal(true);
  };

  return (
    <CookieConsentContext.Provider
      value={{ consent, hasUserConsented, showBanner, acceptAll, rejectAll, updateConsent, openSettings }}
    >
      {children}

      {/* ── Cookie Banner ── */}
      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-xl border-t border-white/10 shadow-2xl"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <Cookie className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-white font-semibold text-sm sm:text-base mb-1">We value your privacy</h3>
                    <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
                      We use cookies to enhance your experience, serve personalized content, and analyze traffic.
                      By clicking &ldquo;Accept All&rdquo;, you consent to our use of cookies.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
                  <button
                    onClick={openSettings}
                    className="flex items-center justify-center gap-2 px-4 py-2 text-sm text-white border border-white/20 rounded hover:bg-white/10 transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    Settings
                  </button>
                  <button
                    onClick={rejectAll}
                    className="px-4 py-2 text-sm text-white border border-white/20 rounded hover:bg-white/10 transition-colors"
                  >
                    Reject All
                  </button>
                  <Button onClick={acceptAll} variant="primary" size="sm">
                    Accept All
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Cookie Settings Modal ── */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[60] w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
                <h2 className="text-lg font-bold text-gray-900">Cookie Preferences</h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600 transition-colors" aria-label="Close cookie settings">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-gray-600 text-sm">
                  Customize your cookie preferences. Necessary cookies cannot be disabled as they are essential for the site to function.
                </p>

                {/* Necessary */}
                <CookieToggleItem icon={<Shield className="w-5 h-5" />} title="Necessary" description="Essential for the website to function." enabled={true} locked badge="Always Active" />
                {/* Functional */}
                <CookieToggleItem icon={<Zap className="w-5 h-5" />} title="Functional" description="Enhanced features and personalization." enabled={localConsent.functional} onChange={() => setLocalConsent(p => ({ ...p, functional: !p.functional }))} />
                {/* Analytics */}
                <CookieToggleItem icon={<BarChart3 className="w-5 h-5" />} title="Analytics" description="Helps us understand website usage." enabled={localConsent.analytics} onChange={() => setLocalConsent(p => ({ ...p, analytics: !p.analytics }))} />
                {/* Marketing */}
                <CookieToggleItem icon={<Megaphone className="w-5 h-5" />} title="Marketing" description="Relevant advertising and tracking." enabled={localConsent.marketing} onChange={() => setLocalConsent(p => ({ ...p, marketing: !p.marketing }))} />
              </div>

              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3 rounded-b-2xl">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded hover:bg-gray-100 transition-colors">Cancel</button>
                <Button onClick={() => persistConsent(localConsent)} size="sm">Save Preferences</Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </CookieConsentContext.Provider>
  );
}

/* ── Toggle Row ── */
function CookieToggleItem({
  icon,
  title,
  description,
  enabled,
  onChange,
  locked = false,
  badge,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  enabled: boolean;
  onChange?: () => void;
  locked?: boolean;
  badge?: string;
}) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors">
      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
          {badge && (
            <span className="px-2 py-0.5 text-[10px] font-medium bg-gray-100 text-gray-500 rounded-full">{badge}</span>
          )}
        </div>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
      <button
        onClick={onChange}
        disabled={locked}
        className={`relative flex-shrink-0 w-11 h-6 rounded-full transition-colors ${
          enabled ? 'bg-amber-500' : 'bg-gray-300'
        } ${locked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
        aria-label={`Toggle ${title} cookies`}
      >
        <motion.div
          animate={{ x: enabled ? 20 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
        />
      </button>
    </div>
  );
}

export function useCookieConsent() {
  const context = useContext(CookieConsentContext);
  if (!context) {
    throw new Error('useCookieConsent must be used within a CookieConsentProvider');
  }
  return context;
}
