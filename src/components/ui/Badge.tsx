import React from 'react';
import { cn } from './Button'; // Reusing cn utility

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'outline' | 'solid' | 'gold';
  className?: string;
}

export function Badge({ children, variant = 'solid', className }: BadgeProps) {
  const baseStyles = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium uppercase tracking-wider";
  
  const variants = {
    outline: "border border-border text-text-secondary",
    solid: "bg-primary-darker text-white",
    gold: "bg-accent-primary text-primary-darker",
  };

  return (
    <span className={cn(baseStyles, variants[variant], className)}>
      {children}
    </span>
  );
}
