import { create } from "zustand";
import { PromptFormValues } from "@/lib/validations/prompt.schema";

export interface RestoredPrompt {
   prompt: string;
   optimizedPrompt: string;
   category: string;
   mode: string;
}

interface PromptState {
   prompt: string;
   category: string;
   mode: string;
   optimizedPrompt: string;
   isOptimized: boolean;
   isOptimizing: boolean;
   optimizeError: string | null;
   historyVersion: number;
   restoreNonce: number;
   setPromptData: (values: PromptFormValues & { optimizedPrompt: string }) => void;
   setIsOptimizing: (isOptimizing: boolean) => void;
   setOptimizeError: (optimizeError: string | null) => void;
   restoreFromHistory: (values: RestoredPrompt) => void;
   bumpHistory: () => void;
   resetPrompt: () => void;
}

export const usePromptStore = create<PromptState>((set) => ({
   prompt: "",
   category: "general",
   mode: "detailed",
   optimizedPrompt: "",
   isOptimized: false,
   isOptimizing: false,
   optimizeError: null,
   historyVersion: 0,
   restoreNonce: 0,
   setPromptData: (values) =>
      set({
         prompt: values.prompt,
         category: values.category,
         mode: values.mode,
         optimizedPrompt: values.optimizedPrompt,
         isOptimized: true,
         optimizeError: null,
      }),
   setIsOptimizing: (isOptimizing) => set({ isOptimizing }),
   setOptimizeError: (optimizeError) => set({ optimizeError }),
   restoreFromHistory: (values) =>
      set((state) => ({
         prompt: values.prompt,
         category: values.category,
         mode: values.mode,
         optimizedPrompt: values.optimizedPrompt,
         isOptimized: true,
         optimizeError: null,
         restoreNonce: state.restoreNonce + 1,
      })),
   bumpHistory: () => set((state) => ({ historyVersion: state.historyVersion + 1 })),
   resetPrompt: () =>
      set({
         prompt: "",
         category: "general",
         mode: "detailed",
         optimizedPrompt: "",
         isOptimized: false,
         isOptimizing: false,
         optimizeError: null,
      }),
}));
