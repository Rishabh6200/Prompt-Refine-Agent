"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Loader2, Sparkles } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { PromptFormValues, promptSchema } from "@/lib/validations/prompt.schema";
import { usePromptStore } from "@/hooks/use-prompt-store";
import { optimizePromptAction } from "@/lib/actions/prompt-actions";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const CategoryItem = [
   { value: "general", label: "General" },
   { value: "coding", label: "Coding" },
   { value: "writing", label: "Writing" },
   { value: "research", label: "Research" },
   { value: "marketing", label: "Marketing" },
   { value: "image-generation", label: "Image Generation" },
];

const OptimizationMode = [
   { value: "quick", label: "Quick — Simple improvements" },
   { value: "detailed", label: "Detailed — Structured prompts" },
   { value: "expert", label: "Expert — Advanced optimization" },
];

const PromptEditor = () => {
   const setPromptData = usePromptStore((state) => state.setPromptData);
   const isOptimizing = usePromptStore((state) => state.isOptimizing);
   const setIsOptimizing = usePromptStore((state) => state.setIsOptimizing);
   const setOptimizeError = usePromptStore((state) => state.setOptimizeError);
   const restoreNonce = usePromptStore((state) => state.restoreNonce);
   const restoredPrompt = usePromptStore((state) => state.prompt);
   const restoredCategory = usePromptStore((state) => state.category);
   const restoredMode = usePromptStore((state) => state.mode);
   const bumpHistory = usePromptStore((state) => state.bumpHistory);

   const form = useForm<PromptFormValues>({
      resolver: zodResolver(promptSchema),
      defaultValues: { prompt: "", category: "general", mode: "detailed" },
      mode: "onChange",
   });

   useEffect(() => {
      if (restoreNonce === 0) return;
      form.reset({
         prompt: restoredPrompt,
         category: restoredCategory as PromptFormValues["category"],
         mode: restoredMode as PromptFormValues["mode"],
      });
   }, [restoreNonce, restoredPrompt, restoredCategory, restoredMode, form]);

   const samplePrompt = "Explain how WebSockets work and when to choose them over HTTP polling for real-time applications.";

   const handleUseSample = () => {
      form.setValue("prompt", samplePrompt, { shouldValidate: true });
      form.setValue("category", "coding", { shouldValidate: true });
      form.setValue("mode", "detailed", { shouldValidate: true });
   };

   const onSubmit = async (values: PromptFormValues) => {
      setIsOptimizing(true);
      setOptimizeError(null);
      try {
         const result = await optimizePromptAction(values);
         if (!result.success || !result.optimizedPrompt) {
            setOptimizeError(result.error ?? "Failed to optimize prompt.");
            return;
         }

         setPromptData({ ...values, optimizedPrompt: result.optimizedPrompt });
         if (result.saved) {
            bumpHistory();
         }

         const resultEl = document.getElementById("optimization-result-card");
         if (resultEl && window.innerWidth < 1024) {
            resultEl.scrollIntoView({ behavior: "smooth", block: "start" });
         }
      } catch (error) {
         setOptimizeError(error instanceof Error ? error.message : "Failed to optimize prompt.");
      } finally {
         setIsOptimizing(false);
      }
   };

   return (
      <Card className="h-full flex flex-col shadow-sm">
         <CardHeader className="pb-3 shrink-0">
            <div className="flex items-center justify-between">
               <CardTitle className="text-xl font-bold">Draft Prompt</CardTitle>
               <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleUseSample}
                  className="text-xs text-muted-foreground hover:text-foreground"
               >
                  Try an example
               </Button>
            </div>
            <CardDescription>
               Write your goal or request. Prompt Refine Agent will structure and optimize it.
            </CardDescription>
         </CardHeader>
         <CardContent className="flex-1 flex flex-col min-h-0 pt-0">
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex-1 flex flex-col min-h-0 justify-between gap-4">
               <Controller
                  name="prompt"
                  control={form.control}
                  render={({ field, fieldState }) => (
                     <Field data-invalid={fieldState.invalid} className="gap-1.5 flex-1 flex flex-col min-h-0">
                        <FieldLabel htmlFor={field.name} className="text-xs font-medium">
                           What do you want AI to do?
                        </FieldLabel>
                        <Textarea
                           {...field}
                           id={field.name}
                           aria-invalid={fieldState.invalid}
                           placeholder="Describe what you want AI to do (e.g. Write a comprehensive guide to Docker for beginners)..."
                           maxLength={5000}
                           className="flex-1 min-h-35 resize-none overflow-y-auto font-mono text-sm"
                        />
                        <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                           <FieldDescription className="text-xs">
                              Minimum 10 characters.
                           </FieldDescription>
                           <span className="shrink-0">{field.value?.length ?? 0}/5000</span>
                        </div>
                        {fieldState.invalid && (
                           <FieldError errors={[{ message: fieldState.error?.message ?? "Please enter at least 10 characters." }]} />
                        )}
                     </Field>
                  )}
               />

               <div className="shrink-0 space-y-3 pt-2 border-t border-border/40">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                     <Controller name="category" control={form.control} render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid} className="gap-1.5">
                           <FieldLabel htmlFor="category" className="text-xs font-medium">Category</FieldLabel>
                           <Select
                              name={field.name}
                              value={field.value}
                              onValueChange={field.onChange}
                              items={CategoryItem}
                           >
                              <SelectTrigger id="category" aria-invalid={fieldState.invalid} className="w-full">
                                 <SelectValue placeholder="Select a category" />
                              </SelectTrigger>
                              <SelectContent alignItemWithTrigger={false}>
                                 {CategoryItem.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>
                                       {item.label}
                                    </SelectItem>
                                 ))}
                              </SelectContent>
                           </Select>
                           {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                     )} />

                     <Controller name="mode" control={form.control} render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid} className="gap-1.5">
                           <FieldLabel htmlFor="mode" className="text-xs font-medium">Optimization Mode</FieldLabel>
                           <Select
                              name={field.name}
                              value={field.value}
                              onValueChange={field.onChange}
                              items={OptimizationMode}
                           >
                              <SelectTrigger id="mode" aria-invalid={fieldState.invalid} className="w-full">
                                 <SelectValue placeholder="Select optimization mode" />
                              </SelectTrigger>
                              <SelectContent alignItemWithTrigger={false}>
                                 {OptimizationMode.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>
                                       {item.label}
                                    </SelectItem>
                                 ))}
                              </SelectContent>
                           </Select>
                           {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                     )} />
                  </div>

                  <Button
                     type="submit"
                     disabled={isOptimizing}
                     className="w-full gap-2 cursor-pointer font-medium"
                  >
                     {isOptimizing ? (
                        <>
                           <Loader2 className="size-4 animate-spin" />
                           Optimizing prompt...
                        </>
                     ) : (
                        <>
                           <Sparkles className="size-4" />
                           Optimize prompt
                        </>
                     )}
                  </Button>
               </div>
            </form>
         </CardContent>
      </Card>
   );
};

export default PromptEditor;
