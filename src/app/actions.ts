
'use server';

import { z } from 'zod';
import { detectCodeLanguage } from '@/ai/flows/detect-code-language';
import { generateCodeExplanation } from '@/ai/flows/generate-code-explanation';

const explainCodeSchema = z.object({
  code: z.string().min(1, { message: 'Code to explain cannot be empty.' }),
  sourceLanguage: z.string(),
  targetLanguage: z.string(),
});

export type ExplanationState = {
  explanation?: string | null;
  detectedLanguage?: string | null;
  error?: string | null;
  key?: number;
};

export async function explainCode(
  prevState: ExplanationState,
  formData: FormData
): Promise<ExplanationState> {
  try {
    const validatedFields = explainCodeSchema.safeParse({
      code: formData.get('code'),
      sourceLanguage: formData.get('sourceLanguage'),
      targetLanguage: formData.get('targetLanguage'),
    });

    if (!validatedFields.success) {
      const firstError = validatedFields.error.flatten().fieldErrors.code?.[0];
      return {
        error: firstError || 'Invalid input.',
        key: Date.now(),
      };
    }

    const { code, sourceLanguage, targetLanguage } = validatedFields.data;

    let languageToUse = sourceLanguage;
    if (sourceLanguage === 'auto') {
      const detectionResult = await detectCodeLanguage({ code });
      if (!detectionResult?.language) {
        return {
          error:
            'Could not detect the programming language. Please select it manually.',
          key: Date.now(),
        };
      }
      languageToUse = detectionResult.language;
    }

    const result = await generateCodeExplanation({
      code,
      language: languageToUse,
      translationLanguage: targetLanguage,
    });

    if (!result?.explanation) {
      return { error: 'Failed to generate explanation.', key: Date.now() };
    }

    return {
      explanation: result.explanation,
      detectedLanguage: languageToUse,
      key: Date.now(),
    };
  } catch (e) {
    console.error(e);
    return {
      error: 'An unexpected error occurred. Please try again later.',
      key: Date.now(),
    };
  }
}
