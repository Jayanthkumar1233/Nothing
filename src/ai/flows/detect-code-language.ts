'use server';

/**
 * @fileOverview This file defines a Genkit flow to detect the programming language of given code.
 *
 * - detectCodeLanguage - A function that takes code as input and returns the detected language.
 * - DetectCodeLanguageInput - The input type for the detectCodeLanguage function.
 * - DetectCodeLanguageOutput - The return type for the detectCodeLanguage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectCodeLanguageInputSchema = z.object({
  code: z.string().describe('The code snippet to analyze.'),
});
export type DetectCodeLanguageInput = z.infer<typeof DetectCodeLanguageInputSchema>;

const DetectCodeLanguageOutputSchema = z.object({
  language: z.string().describe('The detected programming language.'),
});
export type DetectCodeLanguageOutput = z.infer<typeof DetectCodeLanguageOutputSchema>;

export async function detectCodeLanguage(input: DetectCodeLanguageInput): Promise<DetectCodeLanguageOutput> {
  return detectCodeLanguageFlow(input);
}

const detectCodeLanguagePrompt = ai.definePrompt({
  name: 'detectCodeLanguagePrompt',
  input: {schema: DetectCodeLanguageInputSchema},
  output: {schema: DetectCodeLanguageOutputSchema},
  prompt: `You are an expert in identifying programming languages.
  Given the following code snippet, identify the programming language. Respond only with the name of the language.
  
  Code:
  {{code}}`,
});

const detectCodeLanguageFlow = ai.defineFlow(
  {
    name: 'detectCodeLanguageFlow',
    inputSchema: DetectCodeLanguageInputSchema,
    outputSchema: DetectCodeLanguageOutputSchema,
  },
  async input => {
    const {output} = await detectCodeLanguagePrompt(input);
    return output!;
  }
);
