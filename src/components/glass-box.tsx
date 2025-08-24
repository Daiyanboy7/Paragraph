"use client"

import { cn } from '@/lib/utils';
import React from 'react';

interface GlassBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function GlassBox({ children, className, ...props }: GlassBoxProps) {
  return (
    <div
      className={cn(
        'relative w-full rounded-2xl p-6 overflow-hidden',
        'bg-secondary/30 backdrop-blur-xl border border-primary/20',
        'shadow-lg shadow-primary/10',
        'transition-all duration-500 ease-in-out hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/50 hover:-translate-y-2 hover:rotate-[-1deg]',
        className
      )}
      {...props}
    >
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent opacity-50"></div>
      <div className="relative text-base text-foreground/80 leading-relaxed">{children}</div>
    </div>
  );
}
