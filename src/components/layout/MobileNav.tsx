'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X, ChevronDown, ChevronRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/data/navigation';
import { Button } from '../ui/Button';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeToggle } from '../theme/ThemeToggle';
import { SearchTrigger } from '../search/SearchTrigger';

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  // Track expanded sections: 'main' is default. 
  // If 'services' is active, we show service categories.
  const [activeMenu, setActiveMenu] = useState<'main' | 'services'>('main');
  // For accordion inside services
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  
  const pathname = usePathname();

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close on route change
  useEffect(() => {
    setIsOpen(false);
    setActiveMenu('main');
    setExpandedCategory(null);
  }, [pathname]);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Portal content
  const menuContent = (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-primary-darker/98 backdrop-blur-xl flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <Link href="/" className="text-2xl font-bold tracking-tight text-white" onClick={() => setIsOpen(false)}>
              SCLADE
            </Link>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 text-white hover:text-accent-primary transition-colors rounded-full hover:bg-white/5"
              aria-label="Close menu"
            >
              <X className="w-8 h-8" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden p-6">
            <AnimatePresence mode="wait" initial={false}>
              {activeMenu === 'main' ? (
                <motion.div
                  key="main"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  className="space-y-6"
                >
                  {navigation.main.map((item) => (
                    <div key={item.name} className="border-b border-white/5 last:border-0 pb-4 last:pb-0">
                      {item.isMegaMenu ? (
                        <button 
                          onClick={() => setActiveMenu('services')}
                          className="flex items-center justify-between w-full text-3xl font-serif text-white hover:text-accent-primary transition-colors text-left"
                        >
                          {item.name}
                          <ChevronRight className="w-6 h-6 text-white/50" />
                        </button>
                      ) : (
                        <Link 
                          href={item.href}
                          className="text-3xl font-serif text-white block hover:text-accent-primary transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name}
                        </Link>
                      )}
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="services"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 20, opacity: 0 }}
                  className="space-y-6"
                >
                  <button 
                    onClick={() => setActiveMenu('main')}
                    className="flex items-center gap-2 text-accent-primary font-medium mb-6 hover:underline"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Main Menu
                  </button>
                  
                  <h2 className="text-3xl font-serif text-white mb-8">Services</h2>

                  {navigation.main.find(i => i.name === 'Services')?.items?.map((cat) => (
                    <div key={cat.category} className="border-b border-white/10 pb-4">
                      <button
                        onClick={() => setExpandedCategory(expandedCategory === cat.category ? null : cat.category)}
                        className="flex items-center justify-between w-full text-xl font-medium text-white mb-2"
                      >
                        {cat.category}
                        <ChevronDown 
                          className={`w-5 h-5 text-white/50 transition-transform duration-300 ${
                            expandedCategory === cat.category ? 'rotate-180' : ''
                          }`} 
                        />
                      </button>
                      
                      <AnimatePresence>
                        {expandedCategory === cat.category && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-4 py-2 space-y-3 border-l-2 border-white/10 ml-1">
                              {cat.links.map((link) => (
                                <Link
                                  key={link.name}
                                  href={link.href}
                                  className="block text-gray-300 hover:text-white transition-colors text-lg"
                                  onClick={() => setIsOpen(false)}
                                >
                                  {link.name}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-white/10 bg-black/20">
            <div className="flex flex-col gap-4">
               <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">Theme</span>
                  <ThemeToggle />
               </div>
               <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">Search</span>
                  <div className="pointer-events-auto">
                    <SearchTrigger />
                  </div>
               </div>
               <Link href="/contact" onClick={() => setIsOpen(false)} className="mt-4">
                 <Button className="w-full justify-center" size="lg">Get Project Started</Button>
               </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="lg:hidden">
      <button 
        onClick={toggleMenu}
        className="p-2 text-white hover:text-accent-primary transition-colors relative z-50"
        aria-label="Open menu"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <Menu className="w-8 h-8" />
      </button>
      
      {/* 
        This is safe because createPortal handles mounting.
        Checking for document exists to allow SS work without error, 
        though useEffect handles the Hydration mismatch usually.
        We can just conditionally render if mounted.
      */}
      {typeof document !== 'undefined' && createPortal(menuContent, document.body)}
    </div>
  );
}

