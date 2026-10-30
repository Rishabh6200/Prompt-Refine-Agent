import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

const DEFAULT_BASE_URL = "https://ollama.com/v1";
const DEFAULT_MODEL = "gemma4:31b";

export function getOllamaModelId(): string {
   return process.env.OLLAMA_MODEL?.trim() || DEFAULT_MODEL;
}

export function getOllamaLanguageModel() {
   const apiKey = process.env.OLLAMA_API_KEY?.trim();
   if (!apiKey) {
      throw new Error("Set OLLAMA_API_KEY in .env");
   }

   const ollama = createOpenAICompatible({
      name: "ollama",
      baseURL: process.env.OLLAMA_BASE_URL?.trim() || DEFAULT_BASE_URL,
      apiKey,
   });

   return ollama(getOllamaModelId());
}
