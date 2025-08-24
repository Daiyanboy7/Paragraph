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
        'w-full rounded-xl p-6 shadow-lg',
        'bg-secondary/50 border border-border',
        'transition-all duration-300 ease-in-out hover:shadow-2xl hover:border-primary/50 hover:-translate-y-1',
        className
      )}
      {...props}
    >
      <div className="text-base text-foreground/80 leading-relaxed">{children}</div>
    </div>
  );
}
