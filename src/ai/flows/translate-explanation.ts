// This file holds the Genkit flow for translating code explanations into a user-selected language.

'use server';

/**
 * @fileOverview Translates a given text explanation into a specified language.
 *
 * - translateExplanation - A function that translates the input text to the target language.
 * - TranslateExplanationInput - The input type for the translateExplanation function.
 * - TranslateExplanationOutput - The return type for the translateExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateExplanationInputSchema = z.object({
  text: z.string().describe('The text explanation to translate.'),
  targetLanguage: z.string().describe('The target language for the translation.'),
});
export type TranslateExplanationInput = z.infer<typeof TranslateExplanationInputSchema>;

const TranslateExplanationOutputSchema = z.object({
  translatedText: z.string().describe('The translated text explanation.'),
});
export type TranslateExplanationOutput = z.infer<typeof TranslateExplanationOutputSchema>;

export async function translateExplanation(input: TranslateExplanationInput): Promise<TranslateExplanationOutput> {
  return translateExplanationFlow(input);
}

const translateExplanationPrompt = ai.definePrompt({
  name: 'translateExplanationPrompt',
  input: {schema: TranslateExplanationInputSchema},
  output: {schema: TranslateExplanationOutputSchema},
  prompt: `Translate the following text into {{targetLanguage}}:

{{{text}}}`,
});

const translateExplanationFlow = ai.defineFlow(
  {
    name: 'translateExplanationFlow',
    inputSchema: TranslateExplanationInputSchema,
    outputSchema: TranslateExplanationOutputSchema,
  },
  async input => {
    const {output} = await translateExplanationPrompt(input);
    return output!;
  }
);
