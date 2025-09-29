'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Copy, Check, Bot } from 'lucide-react';

type ExplanationDisplayProps = {
  explanation: string | null | undefined;
  detectedLanguage: string | null | undefined;
  pending: boolean;
};

export function ExplanationDisplay({
  explanation,
  detectedLanguage,
  pending,
}: ExplanationDisplayProps) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    if (explanation) {
      navigator.clipboard.writeText(explanation);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  useEffect(() => {
    // Reset copied state when explanation changes
    setIsCopied(false);
  }, [explanation]);

  if (pending) {
    return (
      <Card className="flex-1 flex flex-col">
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent className="flex-1 flex flex-col gap-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-3/4" />
        </CardContent>
      </Card>
    );
  }

  if (!explanation) {
    return (
      <Card className="flex-1 flex flex-col items-center justify-center text-center p-8 border-dashed">
        <Bot className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold text-muted-foreground">
          Your code explanation will appear here
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Enter some code and click "Explain Code" to get started.
        </p>
      </Card>
    );
  }

  return (
    <Card key={explanation} className="flex-1 flex flex-col animate-in fade-in-50 duration-500">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-4">
          <CardTitle>Explanation</CardTitle>
          {detectedLanguage && detectedLanguage !== 'auto' && (
            <Badge variant="secondary" className="capitalize">
              {detectedLanguage}
            </Badge>
          )}
        </div>
        <Button variant="ghost" size="icon" onClick={handleCopy}>
          {isCopied ? (
            <Check className="h-4 w-4 text-primary" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          <span className="sr-only">
            {isCopied ? 'Copied' : 'Copy to clipboard'}
          </span>
        </Button>
      </CardHeader>
      <CardContent className="flex-1">
        <ScrollArea className="h-full">
          <div className="prose prose-sm dark:prose-invert max-w-none text-foreground pr-4 whitespace-pre-wrap">
            {explanation}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
