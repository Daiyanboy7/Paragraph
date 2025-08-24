// src/ai/flows/suggest-layout.ts
'use server';

/**
 * @fileOverview A layout suggestion AI agent.
 *
 * - suggestLayout - A function that handles the layout suggestion process.
 * - SuggestLayoutInput - The input type for the suggestLayout function.
 * - SuggestLayoutOutput - The return type for the suggestLayout function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestLayoutInputSchema = z.object({
  paragraphs: z
    .array(z.string())
    .describe('An array of paragraphs to be placed in the UI.'),
});
export type SuggestLayoutInput = z.infer<typeof SuggestLayoutInputSchema>;

const SuggestLayoutOutputSchema = z.object({
  placements: z
    .array(
      z.object({
        paragraphIndex: z.number().describe('The index of the paragraph.'),
        x: z.number().describe('The x coordinate of the paragraph.'),
        y: z.number().describe('The y coordinate of the paragraph.'),
      })
    )
    .describe('The suggested placements for the paragraphs.'),
});
export type SuggestLayoutOutput = z.infer<typeof SuggestLayoutOutputSchema>;

export async function suggestLayout(input: SuggestLayoutInput): Promise<SuggestLayoutOutput> {
  return suggestLayoutFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestLayoutPrompt',
  input: {schema: SuggestLayoutInputSchema},
  output: {schema: SuggestLayoutOutputSchema},
  prompt: `You are an AI layout assistant. You will take in paragraphs of text, and respond with suggestions for how they should be laid out in a floating UI.

  The UI is based on floating elements, with a soft lavender primary color, very light gray background, and light blue accent color.

  The elements should sway back and forth indefinitely.

  Return the placements as JSON, with each placement containing the paragraph index, and x and y coordinates.

  Paragraphs: {{paragraphs}}`,
});

const suggestLayoutFlow = ai.defineFlow(
  {
    name: 'suggestLayoutFlow',
    inputSchema: SuggestLayoutInputSchema,
    outputSchema: SuggestLayoutOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
