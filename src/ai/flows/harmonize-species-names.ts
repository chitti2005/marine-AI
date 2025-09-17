'use server';

/**
 * @fileOverview This flow harmonizes species names across different datasets (fisheries, otolith, molecular) to the corresponding species ID in the taxonomy data.
 *
 * - harmonizeSpeciesNames - A function that handles the species name harmonization process.
 * - HarmonizeSpeciesNamesInput - The input type for the harmonizeSpeciesNames function.
 * - HarmonizeSpeciesNamesOutput - The return type for the harmonizeSpeciesNames function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HarmonizeSpeciesNamesInputSchema = z.object({
  speciesName: z.string().describe('The species name to harmonize.'),
});
export type HarmonizeSpeciesNamesInput = z.infer<typeof HarmonizeSpeciesNamesInputSchema>;

const HarmonizeSpeciesNamesOutputSchema = z.object({
  speciesId: z.string().describe('The corresponding species ID from the taxonomy data.'),
  confidenceScore: z.number().describe('The confidence score of the species name match.'),
});
export type HarmonizeSpeciesNamesOutput = z.infer<typeof HarmonizeSpeciesNamesOutputSchema>;

export async function harmonizeSpeciesNames(input: HarmonizeSpeciesNamesInput): Promise<HarmonizeSpeciesNamesOutput> {
  return harmonizeSpeciesNamesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'harmonizeSpeciesNamesPrompt',
  input: {schema: HarmonizeSpeciesNamesInputSchema},
  output: {schema: HarmonizeSpeciesNamesOutputSchema},
  prompt: `You are a marine biology expert. Given a species name, you will find the corresponding species ID from the taxonomy data.

Species Name: {{{speciesName}}}

Return the species ID and a confidence score (0-1) indicating the accuracy of the match.`,
});

const harmonizeSpeciesNamesFlow = ai.defineFlow(
  {
    name: 'harmonizeSpeciesNamesFlow',
    inputSchema: HarmonizeSpeciesNamesInputSchema,
    outputSchema: HarmonizeSpeciesNamesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
