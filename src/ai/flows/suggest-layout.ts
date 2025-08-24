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
        paragraphIndex: z
          .number()
          .describe('The index of the paragraph from the input array.'),
        x: z
          .number()
          .describe(
            'The x coordinate (in pixels) for the top-left of the paragraph box.'
          ),
        y: z
          .number()
          .describe(
            'The y coordinate (in pixels) for the top-left of the paragraph box.'
          ),
      })
    )
    .describe(
      'The suggested placements for the paragraphs. The coordinates should be within a 1024x1200 pixel canvas and ensure that boxes can overlap but remain readable.'
    ),
});
export type SuggestLayoutOutput = z.infer<typeof SuggestLayoutOutputSchema>;

export async function suggestLayout(
  input: SuggestLayoutInput
): Promise<SuggestLayoutOutput> {
  return suggestLayoutFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestLayoutPrompt',
  input: {schema: SuggestLayoutInputSchema},
  output: {schema: SuggestLayoutOutputSchema},
  prompt: `You are an AI graphic designer specializing in minimalist and harmonious layouts. Your task is to arrange a series of text paragraphs on a digital canvas.

The canvas is a single, scrollable plane with a very light gray background. The paragraphs will be displayed in "glassmorphism" style boxes – translucent with a blurred background, rounded corners, and a subtle border. These boxes have a fixed width of 350px.

Your goal is to create a visually pleasing, balanced, and "floating" composition. The boxes should overlap to create a sense of depth and fluidity, but not so much that any box is completely obscured. They should feel scattered yet intentionally placed, like scattered petals on water.

The total canvas size available is 1024px wide and can be as tall as needed, though try to keep it compact. The coordinates you provide will be for the top-left corner of each paragraph box.

Here are the paragraphs to lay out:
{{#each paragraphs}}
- Paragraph {{index}}: "{{this}}"
{{/each}}

Please provide the x and y coordinates for each paragraph index to achieve this aesthetic. Ensure the arrangement is creative and avoids simple grid-like patterns. The placements should look intentionally artistic.`,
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
