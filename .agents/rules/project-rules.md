# Project Workspace Rules

These rules apply to all AI agents interacting with the project codebase.

## Quick Reference
- **Stack**: Next.js 16.4.0 (App Router), React 19.3.0, TypeScript 5, Tailwind CSS v4, shadcn/ui (`@base-ui/react`), React Hook Form + Zod v4.
- **Package Manager**: `pnpm`
- **Imports**: Always use `@/...` path aliases and write package imports in a single line (e.g. `import { A, B, C } from "pkg"`). Avoid multi-line imports.
- **Verification**: Run `./node_modules/.bin/tsc --noEmit` and `./node_modules/.bin/eslint .`.
