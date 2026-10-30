<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Prompt Refine Agent Rules & Guidelines

## 1. Project Overview & Architecture
Prompt Refine Agent is a Next.js 16 (App Router) application designed as an AI prompt workspace. Users can draft, optimize, categorize, and test AI prompts across different domains (coding, writing, marketing, research, image generation) and refinement modes (quick, detailed, expert).

### Tech Stack
- **Framework**: Next.js 16.4.0 (App Router), React 19.3.0, React-DOM 19.3.0
- **Language**: TypeScript 5 (Strict Mode, path alias `@/*` pointing to project root)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`, pure CSS tokens in `app/globals.css`, OKLCH color system, `tw-animate-css`)
- **Component Library**: shadcn/ui (`base-nova` style) built on `@base-ui/react` primitives
- **Icons**: `lucide-react`
- **Forms & Validation**: `react-hook-form` (v7) + `zod` (v4) with `@hookform/resolvers/zod`
- **Theming**: `next-themes` (Dark/Light mode support with semantic tokens)
- **Package Manager**: `pnpm`

---

## 2. Directory Structure & File Conventions
```
├── app/                  # Next.js App Router (layout.tsx, page.tsx, globals.css)
├── components/
│   ├── layout/           # Global layouts (navbar, footer, sidebar)
│   ├── prompt/           # Domain-specific components (hero, editor, results, preview)
│   ├── ui/               # shadcn/ui + Base UI primitives (button, card, select, field, etc.)
│   └── theme-provider.tsx# Theme provider configuration
├── hooks/                # Custom React hooks
├── lib/
│   ├── utils.ts          # Core utility functions (cn helper)
│   └── validations/      # Zod validation schemas (e.g. prompt.schema.ts)
└── public/               # Static assets
```

- **Imports**:
  - Always use `@/...` path aliases. Do not use relative traversals like `../../`.
  - Import packages in a single line (keep imported specifiers and package paths on a single line, e.g. `import { A, B, C } from "pkg";`). Avoid multiline import statements for packages.
- **Component Placement**:
  - Reusable primitive UI widgets go in `components/ui/`.
  - Feature-specific components go under `components/<feature>/` (e.g., `components/prompt/`).
  - Page-level or site-wide chrome belongs in `components/layout/`.
  - Data validation schemas must be placed in `lib/validations/*.schema.ts`.

---

## 3. Component & State Guidelines
1. **Server vs. Client Components**:
   - Default to Server Components for presentation and data fetching.
   - Add `"use client"` only when components require browser APIs, event listeners, state (`useState`, `useReducer`), or form handling (`useForm`).
2. **Form Management**:
   - Use `react-hook-form` coupled with Zod schemas via `zodResolver`.
   - Follow the `Field`, `FieldLabel`, `FieldDescription`, and `FieldError` structure established in `components/ui/field.tsx`.
3. **Accessibility & Semantics**:
   - Always ensure interactive elements have semantic HTML (`<button>`, `<main>`, `<header>`, `<nav>`).
   - Pass `aria-invalid`, `data-invalid`, and proper `id`/`htmlFor` associations on all form fields.
   - Provide appropriate `aria-label`s for icon-only buttons.

---

## 4. Styling & Design Standards (Tailwind CSS v4)
1. **Color System**:
   - Always use semantic theme variables (`bg-background`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `text-primary-foreground`, `border-border`, `bg-card`, etc.).
   - Do NOT hardcode raw hex values or arbitrary colors when theme tokens exist.
2. **Tailwind v4 Conventions**:
   - Note that Tailwind v4 does not use `tailwind.config.js`. Themes and custom variants are declared directly in `app/globals.css`.
   - Maintain dark mode compatibility across all new UI components.

---

## 5. Development & Verification Commands
- **Install packages**: `pnpm add <pkg>` (or `pnpm add -D <pkg>`)
- **Type Check**: `pnpm typecheck` (or `./node_modules/.bin/tsc --noEmit`)
- **Lint**: `pnpm lint` (or `./node_modules/.bin/eslint .`)
- **Format**: `pnpm format`
- **Dev Server**: `pnpm dev` (runs on default port 3011, or with `-p <port>`)

Always verify that `tsc --noEmit` and `eslint` pass before finalizing any task.

