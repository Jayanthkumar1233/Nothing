'use server';

/**
 * @fileOverview Generates a code explanation based on the input code and detected language.
 *
 * - generateCodeExplanation - A function that generates the code explanation.
 * - GenerateCodeExplanationInput - The input type for the generateCodeExplanation function.
 * - GenerateCodeExplanationOutput - The return type for the generateCodeExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCodeExplanationInputSchema = z.object({
  code: z.string().describe('The code to be explained.'),
  language: z.string().optional().describe('The programming language of the code.'),
  translationLanguage: z.string().describe('The language to translate the explanation to.'),
});
export type GenerateCodeExplanationInput = z.infer<typeof GenerateCodeExplanationInputSchema>;

const GenerateCodeExplanationOutputSchema = z.object({
  explanation: z.string().describe('The explanation of the code.'),
});
export type GenerateCodeExplanationOutput = z.infer<typeof GenerateCodeExplanationOutputSchema>;

export async function generateCodeExplanation(
  input: GenerateCodeExplanationInput
): Promise<GenerateCodeExplanationOutput> {
  return generateCodeExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCodeExplanationPrompt',
  input: {
    schema: GenerateCodeExplanationInputSchema,
  },
  output: {
    schema: GenerateCodeExplanationOutputSchema,
  },
  prompt: `You are an expert software developer. You are good at explaining the functionality of any given code in any language.

  Please provide a clear and concise explanation of the following code, tailored to the detected programming language.
  The user wants the explanation in this language: {{{translationLanguage}}}.

  Here is the code:
  \`\`\`{{{language}}}\n{{{code}}}\n\`\`\`
  `,
});

const generateCodeExplanationFlow = ai.defineFlow(
  {
    name: 'generateCodeExplanationFlow',
    inputSchema: GenerateCodeExplanationInputSchema,
    outputSchema: GenerateCodeExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
