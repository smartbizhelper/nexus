'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';

const slides = [
  {
    id: 1,
    label: "SCLADE",
    title: "Business & Technology Advisory",
    subtitle: "We help startups and growing businesses design strategy, build technology, and scale with clarity.",
    image: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?w=1600&q=80",
    cta: "Talk to Us",
    link: "/contact"
  },
  {
    id: 2,
    label: "Strategy",
    title: "Business Strategy & Growth",
    subtitle: "Business model structuring, market research, go-to-market strategy, and execution roadmaps for scalable growth.",
    image: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?w=1600&q=80",
    cta: "Explore our services",
    link: "/services"
  },
  {
    id: 3,
    label: "Technology",
    title: "Technology & Digital Solutions",
    subtitle: "Technology architecture planning, product advisory, automation, and system integration aligned with your business goals.",
    image: "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?w=1600&q=80",
    cta: "See how we work",
    link: "/process"
  },
  {
    id: 4,
    label: "Operations",
    title: "Operations & Financial Clarity",
    subtitle: "Operational workflows, process optimisation, financial projections, and strategic business planning.",
    image: "https://images.pexels.com/photos/6476808/pexels-photo-6476808.jpeg?w=1600&q=80",
    cta: "View our approach",
    link: "/services"
  },
  {
    id: 5,
    label: "Advisory",
    title: "Fundraising & Capital Advisory",
    subtitle: "Investment readiness, pitch deck narrative, and fundraising strategy for eligible growth-stage businesses.",
    image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?w=1600&q=80",
    cta: "Book a Consultation",
    link: "/contact"
  }
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div 
      className="relative w-full h-screen overflow-hidden bg-black"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {slides.map((slide, index) => (
        <div 
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
             <Image 
               src={slide.image} 
               alt={slide.title} 
               fill 
               className="object-cover"
               priority={index === 0}
             />
             <div className="absolute inset-0 bg-black/45" /> {/* Dark overlay */}
          </div>

          {/* Content */}
          <div className="relative z-20 h-full container mx-auto px-4 flex flex-col justify-center max-w-7xl">
            <div className={`transition-all duration-700 delay-300 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-widest mb-6">
                {slide.label}
              </span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight max-w-4xl">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-8 leading-relaxed">
                {slide.subtitle}
              </p>
              <Link href={slide.link} className="inline-flex items-center text-accent-primary hover:text-white transition-colors text-lg font-medium group">
                <span className="border-b border-accent-primary group-hover:border-white pb-0.5 transition-colors">
                  {slide.cta}
                </span>
                <ChevronRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Indicators */}
      <div className="absolute bottom-12 left-0 right-0 z-30 flex justify-center gap-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-accent-primary w-8' : 'bg-white/50 hover:bg-white'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
