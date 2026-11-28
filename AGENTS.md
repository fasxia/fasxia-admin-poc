# FASXIA Admin Design PoC

## Scope

- This is a standalone frontend design prototype. Build screens from the user's brief.
- Use synthetic data and browser-local state for interactions. Add real services only when requested.
- Work in this repository. Preserve the existing homepage at `/Users/doug/01_Work/fasxia-code`.
- Company documents live at `/Users/doug/01_Work/01_fasxia`; use its README to find relevant references. Do not copy the company workspace into this repository.
- The current starter is only a setup confirmation page, not an approved admin design.

## Design authority

- Follow `DESIGN.md` and `src/styles/theme.css`, derived from `fasxia/fasxia-admin` at the recorded commit.
- Reuse `src/assets/logo.tsx` for the FASXIA mark and semantic Tailwind colors for UI.
- The reference application's business logic, authentication and analytics are outside this PoC.

## Tooling

- React, TypeScript, Vite, Tailwind CSS through `@tailwindcss/vite`.
- Node.js 24; tested patch version in `.node-version`.
- Use pnpm 11.11.0 as declared by `packageManager`; commit `pnpm-lock.yaml` with dependency changes.
- `pnpm dev`: loopback-only development server on port 3001 with `strictPort` enabled.
- `pnpm lint`: Oxlint from the Vite template.
- `pnpm build`: TypeScript project checks plus production build.
- `pnpm preview`: serve the build on port 3001 after stopping the development server.

## Collaboration

- Preserve existing uncommitted changes and keep commits focused.
- Use feature branches and pull requests for shared work.
- Keep secrets, local environment files, dependencies and generated build output out of Git.
