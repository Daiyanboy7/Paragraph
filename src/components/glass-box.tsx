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
        'w-full rounded-lg p-6 shadow-md',
        'bg-card text-card-foreground border',
        'transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1',
        className
      )}
      {...props}
    >
      <div className="font-serif text-lg text-foreground/90 leading-relaxed space-y-4">{children}</div>
    </div>
  );
}
