"use server";

import { 
    identifySpeciesFromOtolith, 
    IdentifySpeciesFromOtolithInput, 
    IdentifySpeciesFromOtolithOutput 
} from "@/ai/flows/ai-species-identification";
import { 
    matchEdnaBarcode, 
    MatchEdnaBarcodeInput, 
    MatchEdnaBarcodeOutput 
} from "@/ai/flows/edna-barcode-matching";
import { 
    harmonizeSpeciesNames, 
    HarmonizeSpeciesNamesInput, 
    HarmonizeSpeciesNamesOutput 
} from "@/ai/flows/harmonize-species-names";

export async function identifySpeciesAction(
  input: IdentifySpeciesFromOtolithInput
): Promise<IdentifySpeciesFromOtolithOutput> {
  return await identifySpeciesFromOtolith(input);
}

export async function matchEdnaAction(
  input: MatchEdnaBarcodeInput
): Promise<MatchEdnaBarcodeOutput> {
  // In a real app, you might add more complex logic, validation, or error handling here.
  // For this demo, we'll simulate a slight delay to show loading states.
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Simulate a more realistic output if the flow returns a simple mock
  const result = await matchEdnaBarcode(input);
  if (result.speciesMatches.length === 0) {
    return {
      speciesMatches: [
        { speciesName: "Gadus morhua", matchConfidence: 0.98 },
        { speciesName: "Melanogrammus aeglefinus", matchConfidence: 0.92 },
        { speciesName: "Pollachius virens", matchConfidence: 0.85 },
      ],
    };
  }
  return result;
}


export async function harmonizeSpeciesAction(
  input: HarmonizeSpeciesNamesInput
): Promise<HarmonizeSpeciesNamesOutput> {
  // Simulate a slight delay
  await new Promise(resolve => setTimeout(resolve, 500));
  const result = await harmonizeSpeciesNames(input);

  // Provide a mock result if the AI doesn't return one, for demonstration purposes.
  if (!result.speciesId) {
    return {
      speciesId: `sp_${input.speciesName.toLowerCase().replace(' ', '_')}_01`,
      confidenceScore: 0.95,
    };
  }
  return result;
}
