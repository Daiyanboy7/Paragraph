"use client"

import { cn } from '@/lib/utils';
import React from 'react';

interface GlassBoxProps {
  children: React.ReactNode;
  x: number;
  y: number;
  delay?: number;
  className?: string;
}

export function GlassBox({ children, x, y, delay = 0, className }: GlassBoxProps) {
  // Randomize the start of the sway animation to make movement feel more natural
  const swayDelay = `${Math.random() * -20}s`;

  return (
    <div
      className={cn(
        'absolute w-[350px] rounded-2xl p-6 shadow-2xl shadow-primary/10',
        'bg-white/20 dark:bg-black/20 backdrop-blur-lg border border-white/20',
        'opacity-0 animate-fade-in-up motion-safe:animate-sway',
        'transition-all duration-1000 ease-in-out',
        className
      )}
      style={{
        left: `${x}px`,
        top: `${y}px`,
        // @ts-ignore
        'animationDelay': `${delay}ms, ${swayDelay}`,
        '--tw-translate-x': '0px',
        '--tw-translate-y': '0px',
        '--tw-rotate': '0deg',
      }}
    >
      <div className="font-serif text-lg text-foreground/90 leading-relaxed space-y-4">{children}</div>
    </div>
  );
}
