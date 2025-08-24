"use client";

import { useEffect, useState } from 'react';
import { suggestLayout, type SuggestLayoutOutput } from '@/ai/flows/suggest-layout';
import { GlassBox } from '@/components/glass-box';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const paragraphs = [
  "In the heart of a digital cosmos, where ideas swirl like nascent galaxies, Vitreous Writer was born. It is not merely a tool, but a sanctuary for thoughts, a canvas of liquid crystal where words flow with an ethereal grace.",
  "Each paragraph is encapsulated within its own glassy vessel, a rounded rectangle of possibility that drifts in a serene, zero-gravity expanse. These containers are more than just boundaries; they are lenses that focus creativity, shimmering with a soft, lavender light.",
  "Our AI, a silent cartographer of composition, charts the course for your narrative. It suggests a celestial arrangement, a visual poetry where each text element finds its perfect orbit, creating a balanced and harmonious constellation of ideas.",
  "The experience is fluent, seamless. Text materializes with a gentle fade, appearing as if whispered onto the screen. The entire interface sways with a slow, rhythmic pulse, a digital tide that cradles your work in a constant, soothing motion.",
  "This is Vitreous Writer. A space where technology dissolves into artistry, where the boundary between writer and interface blurs, and where your words are free to float, to dance, to become... luminous."
];

export default function Home() {
  const [layout, setLayout] = useState<SuggestLayoutOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const getLayout = async () => {
      setIsLoading(true);
      try {
        const result = await suggestLayout({ paragraphs });
        if (result && result.placements) {
          setLayout(result);
        } else {
          throw new Error("AI did not return valid placements.");
        }
      } catch (e) {
        console.error(e);
        toast({
          title: "AI Layout Failed",
          description: "Could not generate an AI-assisted layout. Using a default arrangement.",
          variant: "destructive",
        });
        const fallbackPlacements = paragraphs.map((_, index) => ({
          paragraphIndex: index,
          x: 50 + (index % 3) * 300,
          y: 50 + Math.floor(index / 3) * 200,
        }));
        setLayout({ placements: fallbackPlacements });
      } finally {
        setIsLoading(false);
      }
    };
    getLayout();
  }, [toast]);

  return (
    <main className="relative min-h-screen w-full overflow-auto bg-background p-8 font-body">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-background blur-3xl"></div>
      
      <header className="relative z-10 text-center mb-16 animate-fade-in-up">
        <h1 className="text-5xl font-bold font-headline text-foreground/90 tracking-tight">
          Vitreous Writer
        </h1>
        <p className="text-muted-foreground mt-2">
          Where your words float in a sea of tranquility.
        </p>
      </header>
      
      <div className="relative h-[1200px] w-full max-w-6xl mx-auto">
        {isLoading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">AI is arranging your thoughts...</p>
          </div>
        ) : (
          layout?.placements.map((placement, i) => {
            const paragraph = paragraphs[placement.paragraphIndex];
            return (
              <GlassBox
                key={placement.paragraphIndex}
                x={placement.x}
                y={placement.y}
                delay={i * 150}
              >
                {paragraph}
              </GlassBox>
            );
          })
        )}
      </div>
    </main>
  );
}
