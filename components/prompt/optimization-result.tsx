"use client";

import { useState } from "react";
import { Check, Copy, Loader2 } from "lucide-react";
import { usePromptStore } from "@/hooks/use-prompt-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const OptimizationResult = () => {
   const { category, mode, optimizedPrompt, isOptimized, isOptimizing, optimizeError } = usePromptStore();
   const [copied, setCopied] = useState(false);

   const handleCopy = async () => {
      if (!optimizedPrompt) return;
      try {
         await navigator.clipboard.writeText(optimizedPrompt);
         setCopied(true);
         setTimeout(() => setCopied(false), 2000);
      } catch (err) {
         console.error("Failed to copy prompt:", err);
      }
   };

   return (
      <Card id="optimization-result-card" className="h-full flex flex-col shadow-sm">
         <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3 shrink-0">
            <div className="space-y-1">
               <CardTitle className="text-xl font-bold">Optimized Prompt</CardTitle>
               <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium capitalize">
                     {category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium capitalize">
                     {mode} mode
                  </span>
               </div>
            </div>
            {isOptimized && optimizedPrompt && (
               <div className="flex items-center gap-2 shrink-0">
                  <Button
                     variant="outline"
                     size="sm"
                     onClick={handleCopy}
                     className="gap-1.5"
                     aria-label="Copy optimized prompt"
                  >
                     {copied ? (
                        <>
                           <Check className="size-4 text-emerald-500" />
                           <span>Copied</span>
                        </>
                     ) : (
                        <>
                           <Copy className="size-4" />
                           <span>Copy</span>
                        </>
                     )}
                  </Button>
               </div>
            )}
         </CardHeader>
         <CardContent className="flex-1 flex flex-col min-h-0 pt-0">
            {isOptimizing ? (
               <div className="flex-1 rounded-lg border border-border/50 bg-muted/20 p-8 flex flex-col items-center justify-center text-center text-muted-foreground min-h-0 animate-pulse">
                  <Loader2 className="size-8 animate-spin text-primary mb-3" />
                  <p className="font-medium text-foreground">Crafting optimal prompt...</p>
                  <p className="text-xs text-muted-foreground mt-1">Applying {mode} framework for {category}</p>
               </div>
            ) : optimizeError ? (
               <div className="flex-1 rounded-lg border border-destructive/40 bg-destructive/10 p-8 flex flex-col items-center justify-center text-center min-h-0">
                  <p className="font-medium text-destructive">Optimization failed</p>
                  <p className="text-sm mt-1 text-muted-foreground">{optimizeError}</p>
               </div>
            ) : isOptimized && optimizedPrompt ? (
               <div className="flex-1 rounded-lg bg-muted/40 p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap border border-border/50 min-h-0 overflow-y-auto">
                  {optimizedPrompt}
               </div>
            ) : (
               <div className="flex-1 rounded-lg border border-dashed border-border/70 p-8 flex flex-col items-center justify-center text-center text-muted-foreground min-h-0">
                  <p className="font-medium text-foreground">No prompt optimized yet</p>
                  <p className="text-sm mt-1">Submit your prompt on the left to see the optimized version here.</p>
               </div>
            )}
         </CardContent>
      </Card>
   );
};

export default OptimizationResult;
