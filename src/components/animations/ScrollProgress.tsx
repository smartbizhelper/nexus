'use client';

import { motion, useScroll } from 'framer-motion';

/**
 * Thin accent-colored progress bar fixed to top of viewport.
 * Tracks page scroll progress. Zero performance cost (GPU-composited).
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-accent-primary via-accent-light to-accent-coral origin-left z-[60]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
