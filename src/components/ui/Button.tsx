import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  children, 
  ...props 
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center rounded transition-all duration-300 font-medium focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-accent-primary text-primary-darker hover:bg-accent-hover hover:shadow-lg hover:scale-[1.02]",
    outline: "border-2 border-accent-primary text-accent-primary hover:bg-accent-primary hover:text-primary-darker",
    ghost: "bg-transparent text-text-primary hover:bg-bg-light hover:text-accent-primary",
    link: "bg-transparent text-accent-primary hover:text-accent-hover underline-offset-4 hover:underline p-0 h-auto font-normal",
  };

  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-6 text-base",
    lg: "h-14 px-8 text-lg",
  };

  return (
    <button 
      className={cn(baseStyles, variants[variant], variant !== 'link' && sizes[size], className)} 
      {...props}
    >
      {children}
    </button>
  );
}
