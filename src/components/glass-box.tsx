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
        'w-full rounded-2xl p-6 shadow-2xl shadow-primary/10',
        'bg-white/20 dark:bg-black/20 backdrop-blur-lg border border-white/20',
        'transition-all duration-1000 ease-in-out',
        className
      )}
      {...props}
    >
      <div className="font-serif text-lg text-foreground/90 leading-relaxed space-y-4">{children}</div>
    </div>
  );
}
