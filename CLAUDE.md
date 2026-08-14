# personal-blog

A public, recruiter-facing portfolio project. Treat it accordingly: no dead
demo links, no TODO-riddled code, no committed secrets, no half-finished
features on `main`.

## Stack (do not swap without discussion)

- **`/web`** — Next.js 16 (App Router, TypeScript, Tailwind v4). Blog posts
  are MDX files in `web/content/posts/`, parsed by `web/src/lib/posts.ts` and
  rendered via `next-mdx-remote/rsc`. Deployed to Vercel.
- **`/api`** — FastAPI (Python 3.12, SQLAlchemy 2.0 async, Alembic, Postgres
  in prod / SQLite in dev+tests). Layered as `routers/` → `services/` →
  `repositories/`. Exists for things that don't fit in git-versioned
  content (currently: per-post view counts). Deployed separately from `/web`
  to Render's free tier (config in `render.yaml`), kept warm by the
  `keep-alive` GitHub Actions workflow so a free-tier sleep doesn't turn into
  a 30-60s cold start on a recruiter's first click.
- Content lives in git, not a CMS. **Publishing a post = adding an `.mdx`
  file and opening a PR** — see the `new-post` skill.

`/web` has its own `AGENTS.md`/`CLAUDE.md` pair generated and maintained by
Next.js tooling (points agents at the bundled Next.js docs for
version-specific breaking changes). Don't delete it — `next dev` regenerates
it anyway.

## Git / commits / PRs (hard rules)

- **No direct commits to `main`.** Every change goes through a feature
  branch + PR, even solo. This is also what makes the commit graph on a
  public profile worth looking at.
- **Conventional Commits** (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`,
  `ci:`, `test:`) — enforced by commitlint via a `commit-msg` hook. Non-
  conforming commit messages are rejected, not just discouraged.
- **Branch protection on `main`**: PR required, CI must pass (web lint +
  typecheck + build, api lint + test) before merge, squash-merge only.
- **Delete the feature branch after merge.** Keeps the branch list signal,
  not noise, on a public repo.
- **No force-push to `main`**, no `--no-verify` to skip hooks.
- Don't `git add -A` / `git add .` blindly — review what's staged.

## Secrets (hard rules)

This repo is public. Anything ever committed is compromised forever via git
history, even if deleted later — so this is prevention, not cleanup.

- `.env*` is gitignored (see root `.gitignore`); only `*.env.example` files
  are ever committed, and only with placeholder values.
- Real secrets live in the hosting platform's secret store only: Vercel env
  vars for `/web`, the API host's env vars for `/api`, GitHub Actions
  encrypted secrets for CI. Never in a file that gets `git add`ed.
- A `pre-commit` hook blocks staging any `.env*` file as a safety net on top
  of `.gitignore`. CI runs `gitleaks` on every PR as the authoritative check.
- Separate credentials for dev vs. prod. Least-privilege API keys.
- If a secret ever leaks: rotate it immediately. Deleting the commit is not
  sufficient — the history still has it until rotated.

## Coding conventions

**`/web`**
- TypeScript strict mode, ESLint (flat config), feature-based structure —
  not a junk-drawer `components/`.
- Server Components by default; `"use client"` only where interactivity
  requires it (see `ViewCounter.tsx` for the pattern: server-fetched initial
  value, client-side refresh).
- Next.js 16: `params`/`searchParams` are `Promise`s, `next dev`/`next build`
  use Turbopack by default, there is no `next lint` (use the ESLint CLI, as
  already wired in `package.json`).

**`/api`**
- Pydantic models for all request/response schemas. Never return SQLAlchemy
  models directly from a route.
- Layered architecture: routers depend on services, services depend on
  repositories, repositories depend on the DB session. Don't skip a layer.
- Ruff + Black for lint/format. Alembic for every schema change — no
  hand-edited production schema.
- Tests use an in-memory SQLite DB via a `get_db` dependency override (see
  `tests/conftest.py`), not the dev database.

**Both**
- CI blocks merge on failing lint/typecheck/test/build. If CI is red, the PR
  doesn't merge — no exceptions for "it's just a personal project."
- No commented-out code, no dead files. Delete rather than comment out.
