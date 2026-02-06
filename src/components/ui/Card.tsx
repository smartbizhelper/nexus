import React from 'react';
import { cn } from './Button';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
}

export function Card({ className, children, hoverEffect = false, ...props }: CardProps) {
  return (
    <div 
      className={cn(
        "bg-white rounded-lg border border-border overflow-hidden",
        hoverEffect && "transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-accent-primary/20",
        className
      )} 
      {...props}
    >
      {children}
    </div>
  );
}
