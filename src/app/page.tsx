
"use client";

import { useState } from 'react';
import { suggestLayout, type SuggestLayoutOutput } from '@/ai/flows/suggest-layout';
import { GlassBox } from '@/components/glass-box';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [paragraphs, setParagraphs] = useState<string[]>([]);
  const [layout, setLayout] = useState<SuggestLayoutOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [text, setText] = useState('');

  const getLayout = async (paragraphsToLayout: string[]) => {
    if (paragraphsToLayout.length === 0) {
      setLayout(null);
      return;
    }
    setIsLoading(true);
    setLayout(null);
    try {
      const result = await suggestLayout({ paragraphs: paragraphsToLayout });
      if (result && result.placements) {
        setParagraphs(paragraphsToLayout);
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
      const fallbackPlacements = paragraphsToLayout.map((_, index) => ({
        paragraphIndex: index,
        x: 50 + (index % 3) * 300,
        y: 50 + Math.floor(index / 3) * 200,
      }));
      setParagraphs(paragraphsToLayout);
      setLayout({ placements: fallbackPlacements });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(event.target.value);
  };
  
  const handleSubmit = () => {
    const paragraphsFromText = text.split('\n').filter(p => p.trim() !== '');
    getLayout(paragraphsFromText);
  }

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
      
      <div className="relative z-10 max-w-2xl mx-auto flex flex-col gap-4 mb-16">
        <Textarea 
          value={text}
          onChange={handleTextChange}
          placeholder="Enter your paragraphs here, separated by new lines..."
          className="w-full min-h-[150px] bg-white/10 dark:bg-black/10 backdrop-blur-sm border-white/20"
          rows={5}
        />
        <Button onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
          Arrange My Thoughts
        </Button>
      </div>

      <div className="relative h-[1200px] w-full max-w-6xl mx-auto">
        {isLoading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">AI is arranging your thoughts...</p>
          </div>
        ) : (
          layout?.placements.map((placement, i) => {
            const paragraph = paragraphs[placement.paragraphIndex];
            if (!paragraph) return null;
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
