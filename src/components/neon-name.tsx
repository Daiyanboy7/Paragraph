"use client";

import { cn } from "@/lib/utils";

export function NeonName() {
  return (
    <div className="flex items-center justify-center">
      <h2
        className="font-headline text-5xl font-bold text-accent"
        style={{
          textShadow: `
            0 0 5px hsl(var(--accent)),
            0 0 10px hsl(var(--accent)),
            0 0 20px hsl(var(--accent)),
            0 0 40px hsl(var(--primary)),
            0 0 80px hsl(var(--primary))
          `,
        }}
      >
        DAIYAN
      </h2>
    </div>
  );
}
