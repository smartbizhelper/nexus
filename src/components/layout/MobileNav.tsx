'use client';

import { useState } from 'react';
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { navigation } from '@/data/navigation';
import { Button } from '../ui/Button';

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>(null);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="lg:hidden">
      <button 
        onClick={toggleMenu}
        className="p-2 text-white hover:text-accent-primary transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
      </button>

      {/* Full screen overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-primary-darker/95 backdrop-blur-md z-50 pt-24 px-6 overflow-y-auto animate-fade-in">
          <div className="flex flex-col gap-6">
            {navigation.main.map((item) => (
              <div key={item.name} className="border-b border-white/10 pb-4">
                {item.isMegaMenu ? (
                  <div>
                    <button 
                      onClick={() => setOpenCategory(openCategory === 'services' ? null : 'services')}
                      className="flex items-center justify-between w-full text-2xl font-serif text-white mb-4"
                    >
                      {item.name}
                      <ChevronDown className={`transition-transform ${openCategory === 'services' ? 'rotate-180 s' : ''}`} />
                    </button>
                    
                    {openCategory === 'services' && (
                      <div className="pl-4 space-y-6 animate-slide-down">
                        {item.items?.map((cat) => (
                          <div key={cat.category}>
                            <h4 className="text-accent-primary uppercase text-xs tracking-widest font-bold mb-3">{cat.category}</h4>
                            <div className="flex flex-col gap-3">
                              {cat.links.map((link) => (
                                <Link 
                                  key={link.name}
                                  href={link.href}
                                  className="text-white/80 hover:text-white"
                                  onClick={toggleMenu}
                                >
                                  {link.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link 
                    href={item.href}
                    className="text-2xl font-serif text-white block hover:text-accent-primary transition-colors"
                    onClick={toggleMenu}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            
            <Link href="/contact" onClick={toggleMenu} className="mt-4">
              <Button className="w-full justify-center">Contact Us</Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
