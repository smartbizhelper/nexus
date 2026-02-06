'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Star } from 'lucide-react';

interface Testimonial {
  quote: string;
  rating: number;
  author: string;
  company: string;
  avatar: string;
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
  autoplay?: boolean;
  interval?: number;
}

/**
 * Auto-advancing testimonial carousel with dot navigation.
 * Pauses on hover. Replaces the static 3-card grid when desired.
 */
export function TestimonialCarousel({
  testimonials,
  autoplay = true,
  interval = 6000,
}: TestimonialCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!autoplay || paused || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, interval);
    return () => clearInterval(timer);
  }, [autoplay, paused, interval, testimonials.length]);

  const t = testimonials[current];
  if (!t) return null;

  return (
    <div
      className="relative bg-section-alt dark:bg-gray-800/50 rounded-2xl p-10 md:p-14 max-w-3xl mx-auto"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35 }}
          className="text-center"
        >
          {/* Stars */}
          <div className="flex justify-center gap-1 mb-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${i < t.rating ? 'fill-accent-primary text-accent-primary' : 'text-gray-300 dark:text-gray-600'}`}
              />
            ))}
          </div>

          {/* Quote */}
          <blockquote className="text-xl md:text-2xl font-serif text-primary-dark dark:text-white mb-8 leading-relaxed">
            &ldquo;{t.quote}&rdquo;
          </blockquote>

          {/* Author */}
          <div className="flex items-center justify-center gap-4">
            <div className="relative w-12 h-12 rounded-full overflow-hidden">
              <Image src={t.avatar} alt={t.author} fill className="object-cover" />
            </div>
            <div className="text-left">
              <p className="font-bold text-primary-dark dark:text-white">{t.author}</p>
              <p className="text-xs text-text-muted uppercase tracking-wider">{t.company}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? 'bg-accent-primary w-8' : 'bg-gray-300 dark:bg-gray-600 w-2 hover:bg-gray-400'
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
