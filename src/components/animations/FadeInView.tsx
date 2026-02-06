'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useIntersection } from '@/components/hooks/useIntersection';

interface FadeInViewProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
  once?: boolean;
}

const directionOffset = {
  up: { y: 30 },
  down: { y: -30 },
  left: { x: -30 },
  right: { x: 30 },
  none: {},
};

export function FadeInView({
  children,
  delay = 0,
  direction = 'up',
  className,
  once = true,
}: FadeInViewProps) {
  const prefersReduced = useReducedMotion();
  const { elementRef, isVisible } = useIntersection({ threshold: 0.15 });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={elementRef}
      initial={{ opacity: 0, ...directionOffset[direction] }}
      animate={isVisible ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...directionOffset[direction] }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
