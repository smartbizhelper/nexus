import { useState, useEffect } from 'react';

export function useStickyNav(threshold: number = 50) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsScrolled(currentScrollY > threshold);
      
      // Hide on scroll down (optional behavior, prompt says "Scroll up after scrolling down: navbar stays visible")
      // Prompt: "Scroll down: navbar background fades to dark with blur. Scroll up after scrolling down: navbar stays visible (sticky)"
      // So it's always visible essentially, just changes style.
      // But standard sticky behavior often hides on scroll down to save space. 
      // Re-reading prompt: "Sticky, with background blur on scroll". 
      // "On homepage: transparent background... On scroll (>50px): semi-transparent dark".
      
      setIsVisible(true); // Always visible based on prompt description "Sticky"
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold, lastScrollY]);

  return { isScrolled, isVisible };
}
