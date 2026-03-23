'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Rocket, Star, Users } from 'lucide-react';

interface Activity {
  id: string;
  message: string;
  timestamp: number;
  icon: 'check' | 'rocket' | 'star' | 'users';
}

const SEED_ACTIVITIES: Activity[] = [
  { id: '1', message: 'SCLADE delivered growth strategy for TechScale AI', timestamp: Date.now() - 3600000, icon: 'rocket' },
  { id: '2', message: 'New 5-star review from GlobalBank', timestamp: Date.now() - 7200000, icon: 'star' },
  { id: '3', message: 'Senior UI/UX Designer joined the team', timestamp: Date.now() - 43200000, icon: 'users' },
  { id: '4', message: 'Case study published: FinTech Platform Redesign', timestamp: Date.now() - 86400000, icon: 'check' },
];

const ROTATING_MESSAGES = [
  'Enterprise dashboard deployed to production',
  'Workshop completed with Fortune 500 company',
  'Blog post published: "Future of Web Design"',
  'Mobile app update shipped for HealthPlus',
  'New partnership announced with CloudNet',
  'Design system v3.0 released internally',
];

const iconMap = {
  check: CheckCircle2,
  rocket: Rocket,
  star: Star,
  users: Users,
};

/**
 * Simulated live activity feed showing recent company events.
 * Rotates new items every 25s for a sense of dynamism.
 */
export function LiveActivityFeed() {
  const [activities, setActivities] = useState<Activity[]>(SEED_ACTIVITIES);

  useEffect(() => {
    const timer = setInterval(() => {
      const msg = ROTATING_MESSAGES[Math.floor(Math.random() * ROTATING_MESSAGES.length)];
      const icons: Activity['icon'][] = ['check', 'rocket', 'star', 'users'];
      const newItem: Activity = {
        id: Date.now().toString(),
        message: msg,
        timestamp: Date.now(),
        icon: icons[Math.floor(Math.random() * icons.length)],
      };
      setActivities(prev => [newItem, ...prev.slice(0, 3)]);
    }, 25000);
    return () => clearInterval(timer);
  }, []);

  const relativeTime = (ts: number) => {
    const secs = Math.floor((Date.now() - ts) / 1000);
    if (secs < 60) return 'Just now';
    if (secs < 3600) return `${Math.floor(secs / 60)}m ago`;
    if (secs < 86400) return `${Math.floor(secs / 3600)}h ago`;
    return `${Math.floor(secs / 86400)}d ago`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-border dark:border-gray-700">
      <h3 className="text-lg font-semibold text-primary-dark dark:text-white mb-5">
        Recent Activity
      </h3>
      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {activities.map(a => {
            const Icon = iconMap[a.icon];
            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, x: -20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-start gap-3 p-3 bg-bg-lighter dark:bg-gray-700/50 rounded-lg overflow-hidden"
              >
                <Icon className="w-5 h-5 text-accent-primary flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-primary-dark dark:text-white truncate">{a.message}</p>
                  <p className="text-xs text-text-muted mt-0.5">{relativeTime(a.timestamp)}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
