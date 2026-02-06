'use client';

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

interface ParallaxProps {
  children: React.ReactNode;
  /** Multiplier: 0.5 = half-speed, -0.5 = inverted. Default 0.3 */
  speed?: number;
  className?: string;
}

/**
 * Wraps children in a parallax layer that shifts on scroll.
 * Respects `prefers-reduced-motion`.
 */
export function Parallax({ children, speed = 0.3, className }: ParallaxProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, speed * 100]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
