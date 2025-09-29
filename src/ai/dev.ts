import { config } from 'dotenv';
config();

import '@/ai/flows/generate-code-explanation.ts';
import '@/ai/flows/translate-explanation.ts';
import '@/ai/flows/detect-code-language.ts';