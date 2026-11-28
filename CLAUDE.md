@AGENTS.md

## Local editing and Codex handoff

- The user uses Claude for local design implementation only. Work directly in `/Users/doug/01_Work/fasxia-admin-poc`.
- Read `README.md` and `DESIGN.md` before changing screens. Reuse the existing brand tokens and logo.
- Keep the current branch and all existing local changes. Do not create a new clone, worktree or branch for this workflow.
- Do not configure GitHub integrations, run `gh`, change repository visibility or remotes, or run Git write/network commands (including commit, push, pull and fetch). Codex handles commits and pushes after the user asks.
- Local read-only Git commands such as `git status` and `git diff` are fine for understanding changes.
- Preserve `.git` and Git configuration so Codex can review and publish the local changes later.
- Run `pnpm lint` and `pnpm build` after implementation. Report the changed files, validation results and any remaining work.
- Preview is `http://127.0.0.1:3001/`. Reuse the running development server; if it is stopped, use `pnpm dev`.
- Keep the existing homepage and reference admin outside this task. Use synthetic data and frontend-only interactions.
