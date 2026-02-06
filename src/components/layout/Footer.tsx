import Link from 'next/link';
import { navigation } from '@/data/navigation';
import { Linkedin, Github, Youtube, Instagram, Twitter, MapPin } from 'lucide-react';
import { Newsletter } from '../sections/Newsletter';

export function Footer() {
  const iconMap: any = {
    Linkedin,
    Github,
    Youtube,
    Instagram,
    Twitter
  };

  return (
    <footer className="bg-primary-darker text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Newsletter Section */}
        <div className="mb-16 border-b border-white/10 pb-12">
           <Newsletter />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Col 1: Links */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6">Explore</h4>
            <ul className="space-y-4">
              {navigation.footer.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-accent-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: Business */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6">Business</h4>
            <ul className="space-y-4 text-gray-400">
              <li>
                <a href="mailto:sales@nexustech.com" className="hover:text-accent-primary transition-colors">
                  sales@nexustech.com
                </a>
              </li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>

          {/* Col 3: Careers */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6">Careers</h4>
            <ul className="space-y-4 text-gray-400">
              <li>
                <a href="mailto:talent@nexustech.com" className="hover:text-accent-primary transition-colors">
                  talent@nexustech.com
                </a>
              </li>
              <li>
                 <Link href="/careers" className="text-accent-primary hover:underline">
                   View Openings
                 </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Location */}
          <div>
             <h4 className="text-lg font-serif font-bold mb-6">Global Presence</h4>
             <div className="flex flex-wrap gap-2">
                {['India', 'USA', 'UK', 'Singapore', '+10 Others'].map(loc => (
                  <span key={loc} className="bg-white/5 px-3 py-1 rounded-full text-xs text-gray-300 border border-white/10">
                    {loc}
                  </span>
                ))}
             </div>
          </div>
        </div>

        {/* Social & Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 gap-6">
          
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight">NEXUS</span>
          </div>

          <div className="flex gap-6">
            {navigation.footer.social.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <a 
                  key={item.name} 
                  href={item.href} 
                  className="text-gray-400 hover:text-accent-primary hover:-translate-y-1 transition-all"
                  aria-label={item.name}
                >
                  {Icon && <Icon className="w-5 h-5" />}
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 mt-12 gap-4">
           <div className="flex gap-6">
             {navigation.footer.legal.map(link => (
               <Link key={link.name} href={link.href} className="hover:text-white transition-colors">
                 {link.name}
               </Link>
             ))}
           </div>
           <p>© Nexus Tech 2026. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}
