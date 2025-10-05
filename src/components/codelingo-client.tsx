'use client';

import { useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useToast } from '@/hooks/use-toast';
import { explainCode, type ExplanationState } from '@/app/actions';
import { PROGRAMMING_LANGUAGES, TRANSLATION_LANGUAGES } from '@/app/lib/constants';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ExplanationDisplay } from './explanation-display';
import { Sparkles, Languages } from 'lucide-react';

const initialState: ExplanationState = {
  explanation: null,
  detectedLanguage: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full" size="lg">
      {pending ? (
        <>
          <Sparkles className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Explain Code
        </>
      )}
    </Button>
  );
}

export function CodeLingoClient() {
  const [state, formAction] = useActionState(explainCode, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: state.error,
      });
    }
  }, [state.key, state.error, toast]);

  const { pending } = useFormStatus();

  return (
    <form action={formAction} className="flex-1 flex flex-col">
      <div className="flex-1 grid md:grid-cols-2 gap-6 p-4 md:p-6 lg:p-8">
        <div className="flex flex-col gap-4">
          <Label htmlFor="code-input" className="text-base font-semibold">
            Your Code
          </Label>
          <Textarea
            id="code-input"
            name="code"
            placeholder="Paste your code here..."
            className="flex-1 resize-none font-code text-sm !border-input"
            required
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="source-language">Code Language</Label>
              <Select name="sourceLanguage" defaultValue="auto">
                <SelectTrigger id="source-language">
                  <Languages className="h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  {PROGRAMMING_LANGUAGES.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="target-language">Explanation Language</Label>
              <Select name="targetLanguage" defaultValue="English">
                <SelectTrigger id="target-language">
                  <Languages className="h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  {TRANSLATION_LANGUAGES.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <SubmitButton />
        </div>
        <div className="flex flex-col min-h-[300px] md:min-h-0">
          <ExplanationDisplay
            explanation={state.explanation}
            detectedLanguage={state.detectedLanguage}
            pending={pending}
          />
        </div>
      </div>
    </form>
  );
}
