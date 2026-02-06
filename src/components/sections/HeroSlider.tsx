'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';

const slides = [
  {
    id: 1,
    label: "Designing for",
    title: "Connected Experiences",
    subtitle: "Bridging the gap between physical and digital worlds through intuitive interfaces and robust IoT infrastructure.",
    image: "https://images.pexels.com/photos/3861943/pexels-photo-3861943.jpeg?w=1600&q=80",
    cta: "View our success stories",
    link: "/work"
  },
  {
    id: 2,
    label: "Designing for",
    title: "Enterprise Solutions",
    subtitle: "Scalable digitally-enabled ecosystems that drive operational efficiency and business growth.",
    image: "https://images.pexels.com/photos/3988944/pexels-photo-3988944.jpeg?w=1600&q=80",
    cta: "Explore tailored solutions",
    link: "/services"
  },
  {
    id: 3,
    label: "Designing for",
    title: "Financial Innovation",
    subtitle: "Secure, compliant, and user-friendly fintech platforms for the modern economy.",
    image: "https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?w=1600&q=80",
    cta: "See our fintech work",
    link: "/work/fintech-platform"
  },
  {
    id: 4,
    label: "Designing for",
    title: "Retail Transformation",
    subtitle: "Reimagining the shopping experience with AI-driven personalization and seamless omnichannel flows.",
    image: "https://images.pexels.com/photos/5386656/pexels-photo-5386656.jpeg?w=1600&q=80",
    cta: "View retail case study",
    link: "/work/ecommerce-redesign"
  },
  {
    id: 5,
    label: "Designing for",
    title: "Cloud & AI Platforms",
    subtitle: "Harnessing the power of data and cloud computing to solve complex problems.",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?w=1600&q=80",
    cta: "Learn about AI services",
    link: "/services/ai-ml-solutions"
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
