'use server';

/**
 * @fileOverview This file defines a Genkit flow for AI-powered species identification from otolith images.
 *
 * - identifySpeciesFromOtolith - A function that accepts an otolith image and returns suggested species IDs.
 * - IdentifySpeciesFromOtolithInput - The input type for the identifySpeciesFromOtolith function.
 * - IdentifySpeciesFromOtolithOutput - The return type for the identifySpeciesFromOtolith function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifySpeciesFromOtolithInputSchema = z.object({
  otolithImageDataUri: z
    .string()
    .describe(
      "A photo of an otolith, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type IdentifySpeciesFromOtolithInput = z.infer<typeof IdentifySpeciesFromOtolithInputSchema>;

const IdentifySpeciesFromOtolithOutputSchema = z.object({
  suggestedSpeciesIds: z
    .array(z.string())
    .describe('An array of suggested species IDs based on the otolith image.'),
});
export type IdentifySpeciesFromOtolithOutput = z.infer<typeof IdentifySpeciesFromOtolithOutputSchema>;

export async function identifySpeciesFromOtolith(
  input: IdentifySpeciesFromOtolithInput
): Promise<IdentifySpeciesFromOtolithOutput> {
  return identifySpeciesFromOtolithFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifySpeciesFromOtolithPrompt',
  input: {schema: IdentifySpeciesFromOtolithInputSchema},
  output: {schema: IdentifySpeciesFromOtolithOutputSchema},
  prompt: `You are an expert marine biologist specializing in identifying fish species from otolith images.

  Given an image of an otolith, suggest a list of possible species IDs from the Taxonomy Collection that the otolith might belong to.  Return ONLY the array of species IDs and nothing else.

  Otolith Image: {{media url=otolithImageDataUri}}
  `,
});

const identifySpeciesFromOtolithFlow = ai.defineFlow(
  {
    name: 'identifySpeciesFromOtolithFlow',
    inputSchema: IdentifySpeciesFromOtolithInputSchema,
    outputSchema: IdentifySpeciesFromOtolithOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
