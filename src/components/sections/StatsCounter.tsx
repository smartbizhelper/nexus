'use client';

import { useIntersection } from '../hooks/useIntersection';
import { useCountUp } from '../hooks/useCountUp';

function StatItem({ value, label }: { value: number; label: string }) {
  const { elementRef, isVisible } = useIntersection();
  const count = useCountUp(value, 2000, isVisible);

  return (
    <div ref={elementRef} className="text-center p-8 border-r last:border-r-0 border-gray-200">
      <div className="text-5xl md:text-6xl font-serif font-bold text-primary-dark mb-4">
        {count}+
      </div>
      <div className="text-text-muted font-medium uppercase tracking-wider text-sm">
        {label}
      </div>
    </div>
  );
}

export function StatsCounter() {
  const stats = [
    { value: 50, label: 'Clients Advised' },
    { value: 120, label: 'Strategy Projects' },
    { value: 15, label: 'Industries' },
    { value: 35, label: 'Tech Solutions Delivered' },
  ];

  return (
    <section className="bg-white py-12 border-b border-border">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 divider-x">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
