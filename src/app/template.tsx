import { PageTransition } from '@/components/animations/PageTransition';

/**
 * Next.js template wraps page content with entry animations.
 * template.tsx re-renders on every route change (unlike layout.tsx).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
