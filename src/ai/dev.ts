import { config } from 'dotenv';
config();

import '@/ai/flows/ai-species-identification.ts';
import '@/ai/flows/edna-barcode-matching.ts';
import '@/ai/flows/harmonize-species-names.ts';
import '@/ai/flows/chatbot.ts';
