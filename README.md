# Prompt Refine Agent

An AI prompt workspace built with Next.js 16 (App Router), React 19, Tailwind CSS v4, and shadcn/ui. Draft, optimize, categorize, and test AI prompts across different domains and refinement modes.

## Tech Stack
- **Framework**: Next.js 16 (App Router), React 19
- **Styling**: Tailwind CSS v4, shadcn/ui (`base-nova` style on `@base-ui/react`)
- **Forms & Validation**: `react-hook-form` + `zod`
- **Database**: PostgreSQL (Neon) with Drizzle ORM
- **LLM Integration**: Vercel AI SDK with Ollama Cloud

## Getting Started

1. Copy `.env.example` to `.env` and fill in required values:
   ```bash
   cp .env.example .env
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Run the development server:
   ```bash
   pnpm dev
   ```
