"use client";

import { Rocket } from 'lucide-react';

export function RocketAnimation() {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none">
      <div className="absolute animate-rocket-fly opacity-0">
        <Rocket className="w-12 h-12 text-accent/80" style={{ transform: 'rotate(-45deg)' }}/>
      </div>
    </div>
  );
}
