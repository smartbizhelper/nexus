'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '../ui/Button';
import { FadeInView } from '../animations/FadeInView';

export function CTABanner() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
           src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?w=1600&q=80" 
           alt="Business advisory consultation" 
           fill 
           className="object-cover"
        />
        <div className="absolute inset-0 bg-primary-dark/80" />
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10 text-center">
        <FadeInView direction="up" delay={0}>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight">
            Let&apos;s design strategy <br/> and scale with clarity
          </h2>
        </FadeInView>
        <FadeInView direction="up" delay={0.2}>
          <Link href="/contact">
            <Button size="lg" className="bg-accent-primary text-black hover:bg-accent-hover hover:scale-105 shadow-lg shadow-accent-primary/20">
              Schedule a Consultation
            </Button>
          </Link>
        </FadeInView>
      </div>
    </section>
  );
}
