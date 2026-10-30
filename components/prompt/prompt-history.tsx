"use client";

import { useEffect, useState } from "react";
import { History, Loader2, Trash2 } from "lucide-react";
import { usePromptStore } from "@/hooks/use-prompt-store";
import { deletePromptAction, getRecentPromptsAction } from "@/lib/actions/prompt-actions";
import type { Prompt } from "@/lib/db/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function truncate(text: string, max = 90): string {
   const trimmed = text.trim();
   if (trimmed.length <= max) return trimmed;
   return `${trimmed.slice(0, max).trimEnd()}…`;
}

function formatSavedAt(value: Date | string): string {
   const date = value instanceof Date ? value : new Date(value);
   if (Number.isNaN(date.getTime())) return "";
   return date.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

const PromptHistory = () => {
   const restoreFromHistory = usePromptStore((state) => state.restoreFromHistory);
   const historyVersion = usePromptStore((state) => state.historyVersion);
   const [items, setItems] = useState<Prompt[]>([]);
   const [isLoading, setIsLoading] = useState(true);
   const [error, setError] = useState<string | null>(null);
   const [deletingId, setDeletingId] = useState<string | null>(null);

   useEffect(() => {
      let cancelled = false;

      const load = async () => {
         setIsLoading(true);
         const result = await getRecentPromptsAction(20);
         if (cancelled) return;

         if (!result.success) {
            setError(result.error ?? "DATABASE_URL is not configured.");
            setItems([]);
         } else {
            setError(null);
            setItems(result.data ?? []);
         }
         setIsLoading(false);
      };

      void load();
      return () => {
         cancelled = true;
      };
   }, [historyVersion]);

   const handleDelete = async (id: string) => {
      setDeletingId(id);
      const result = await deletePromptAction(id);
      setDeletingId(null);
      if (!result.success) {
         setError(result.error ?? "Failed to delete prompt.");
         return;
      }
      setItems((current) => current.filter((item) => item.id !== id));
   };

   const handleRestore = (item: Prompt) => {
      restoreFromHistory({
         prompt: item.prompt,
         optimizedPrompt: item.optimizedPrompt,
         category: item.category,
         mode: item.mode,
      });
      const editorEl = document.getElementById("prompt-editor");
      if (editorEl) {
         editorEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
   };

   return (
      <Card id="prompt-history" className="w-full shadow-sm">
         <CardHeader>
            <div className="flex items-center justify-between">
               <div>
                  <CardTitle className="text-xl font-bold">History</CardTitle>
                  <CardDescription>Reopen or delete prompts saved in this browser session.</CardDescription>
               </div>
               {items.length > 0 && (
                  <span className="text-xs font-medium text-muted-foreground px-2.5 py-1 rounded-full bg-secondary">
                     {items.length} {items.length === 1 ? "saved prompt" : "saved prompts"}
                  </span>
               )}
            </div>
         </CardHeader>
         <CardContent>
            {isLoading ? (
               <div className="flex min-h-32 items-center justify-center text-muted-foreground">
                  <Loader2 className="size-6 animate-spin text-primary" />
                  <span className="sr-only">Loading saved prompts</span>
               </div>
            ) : error ? (
               <div className="flex min-h-32 items-center justify-center rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-6 text-center">
                  <p className="text-sm text-destructive">{error}</p>
               </div>
            ) : items.length === 0 ? (
               <div className="flex min-h-32 flex-col items-center justify-center rounded-lg border border-dashed border-border/70 px-4 py-6 text-center text-muted-foreground">
                  <History className="mb-2 size-6" />
                  <p className="font-medium text-foreground">No saved prompts yet</p>
                  <p className="mt-1 text-sm">Optimize a draft to see it saved here automatically.</p>
               </div>
            ) : (
               <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {items.map((item) => (
                     <li key={item.id} className="h-full">
                        <div className="group relative flex h-full flex-col justify-between rounded-lg border border-border/60 bg-muted/20 p-3 transition-all hover:border-border hover:bg-muted/40">
                           <button
                              type="button"
                              onClick={() => handleRestore(item)}
                              className="w-full text-left focus:outline-none"
                           >
                              <p className="text-sm font-medium text-foreground line-clamp-3 leading-snug">
                                 {truncate(item.prompt, 140)}
                              </p>
                              <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                                 <span className="capitalize font-medium text-foreground/80">{item.category}</span>
                                 <span>·</span>
                                 <span className="capitalize">{item.mode}</span>
                                 {item.createdAt ? <span>· {formatSavedAt(item.createdAt)}</span> : ""}
                              </div>
                           </button>
                           <div className="mt-2.5 flex justify-end pt-2 border-t border-border/40">
                              <Button
                                 type="button"
                                 variant="ghost"
                                 size="sm"
                                 className="h-7 px-2 text-xs text-muted-foreground hover:text-destructive"
                                 aria-label="Delete saved prompt"
                                 disabled={deletingId === item.id}
                                 onClick={() => handleDelete(item.id)}
                              >
                                 {deletingId === item.id ? (
                                    <Loader2 className="size-3.5 animate-spin" />
                                 ) : (
                                    <>
                                       <Trash2 className="size-3.5 mr-1" />
                                       Delete
                                    </>
                                 )}
                              </Button>
                           </div>
                        </div>
                     </li>
                  ))}
               </ul>
            )}
         </CardContent>
      </Card>
   );
};

export default PromptHistory;
