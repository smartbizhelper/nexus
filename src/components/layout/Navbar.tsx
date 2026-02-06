'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/data/navigation';
import { useStickyNav } from '@/components/hooks/useStickyNav';
import { MobileNav } from './MobileNav';
import { Button } from '../ui/Button';
import { cn } from '@/components/ui/Button';
import { SearchTrigger } from '@/components/search/SearchTrigger';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export function Navbar() {
  const { isScrolled } = useStickyNav();
  const pathname = usePathname();
  const isHomepage = pathname === '/';

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        isScrolled || !isHomepage 
          ? "bg-primary-dark/80 backdrop-blur-xl py-3 shadow-lg border-b border-white/5" 
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 max-w-7xl flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="relative z-50">
           <span className="text-2xl font-bold tracking-tight text-white hover:text-accent-primary transition-colors">
            NEXUS
           </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navigation.main.map((item) => {
            if (item.isMegaMenu) {
              return (
                <div key={item.name} className="group relative">
                  <button className="text-white hover:text-accent-primary font-medium py-2 px-1 text-sm tracking-wide">
                    {item.name}
                  </button>
                  
                  {/* Mega Menu Dropdown */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] bg-gray-900/95 backdrop-blur-xl p-8 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 -translate-y-2 group-hover:translate-y-0 border border-white/10">
                    <div className="grid grid-cols-4 gap-8">
                      {item.items?.map((cat) => (
                        <div key={cat.category}>
                          <h4 className="text-accent-primary uppercase text-xs font-bold tracking-wider mb-4 border-b border-white/10 pb-2">
                            {cat.category}
                          </h4>
                          <ul className="space-y-3">
                            {cat.links.map((link) => (
                              <li key={link.name}>
                                <Link 
                                  href={link.href}
                                  className="text-gray-400 hover:text-white text-sm transition-colors block"
                                >
                                  {link.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            
            return (
              <Link 
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm tracking-wide relative group font-medium transition-colors",
                  pathname === item.href ? "text-accent-primary" : "text-white hover:text-accent-primary"
                )}
              >
                {item.name}
                <span className={cn(
                  "absolute -bottom-1 left-0 h-0.5 bg-accent-primary transition-all duration-300",
                  pathname === item.href ? "w-full" : "w-0 group-hover:w-full"
                )} />
              </Link>
            );
          })}
          
          <SearchTrigger />

          <ThemeToggle />

          <Link href="/contact">
            <Button variant="primary" size="sm" className="hover:shadow-lg hover:shadow-accent-primary/20">
              Contact Us
            </Button>
          </Link>
        </nav>

        {/* Mobile Nav */}
        <MobileNav />
      </div>
    </header>
  );
}
