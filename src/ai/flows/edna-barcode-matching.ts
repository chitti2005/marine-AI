// src/ai/flows/edna-barcode-matching.ts
'use server';
/**
 * @fileOverview Matches uploaded eDNA sequences against a reference database using AI.
 *
 * - matchEdnaBarcode - A function that handles the eDNA barcode matching process.
 * - MatchEdnaBarcodeInput - The input type for the matchEdnaBarcode function.
 * - MatchEdnaBarcodeOutput - The return type for the matchEdnaBarcode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchEdnaBarcodeInputSchema = z.object({
  sequence: z
    .string()
    .describe('The eDNA sequence to match against the reference database.'),
});
export type MatchEdnaBarcodeInput = z.infer<typeof MatchEdnaBarcodeInputSchema>;

const MatchEdnaBarcodeOutputSchema = z.object({
  speciesMatches: z.array(
    z.object({
      speciesName: z.string().describe('The name of the matched species.'),
      matchConfidence: z
        .number()
        .describe('The confidence score of the match (0-1).'),
    })
  ),
});
export type MatchEdnaBarcodeOutput = z.infer<typeof MatchEdnaBarcodeOutputSchema>;

export async function matchEdnaBarcode(input: MatchEdnaBarcodeInput): Promise<MatchEdnaBarcodeOutput> {
  return matchEdnaBarcodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchEdnaBarcodePrompt',
  input: {schema: MatchEdnaBarcodeInputSchema},
  output: {schema: MatchEdnaBarcodeOutputSchema},
  prompt: `You are an expert in eDNA sequence matching.

You will receive an eDNA sequence and must compare it against a reference database to identify potential species matches.
Return the species matches with their confidence scores.

eDNA Sequence: {{{sequence}}}

Format your response as a JSON array of objects, where each object has 'speciesName' and 'matchConfidence' fields. The confidence score should be between 0 and 1.
`,
});

const matchEdnaBarcodeFlow = ai.defineFlow(
  {
    name: 'matchEdnaBarcodeFlow',
    inputSchema: MatchEdnaBarcodeInputSchema,
    outputSchema: MatchEdnaBarcodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);










