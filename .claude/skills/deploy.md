---
name: deploy
description: Use when the user wants to deploy or ship changes to production for this blog (frontend and/or backend).
---

Two independently deployed services.

## Current state

- **`/web`**: linked to Vercel (project `personal-blog`) and deployed via
  CLI (`vercel --prod` from inside `web/`). GitHub Git integration is *not*
  connected yet — pushes to `main` do not auto-deploy until that's set up
  (one-time OAuth consent in the Vercel dashboard, can't be done via API).
  Until then, redeploy manually after merging to `main`.
- **`/api`**: deploys to Render via the `render.yaml` Blueprint at the repo
  root, kept warm by `.github/workflows/keep-alive.yml` (Render's free tier
  sleeps after 15min idle otherwise — a cold start on a recruiter's first
  click is worse than the Actions minutes this costs).
- **Database**: Neon Postgres. Connection string goes directly into Render's
  env var UI, never into git or chat.

## First-time setup for `/api` (do once)

1. Sign up at Render (render.com), no card required for the free tier as of
   this writing — confirm at signup, free-tier terms change.
2. **New +** → **Blueprint**, select the `personal-blog` GitHub repo. Render
   reads `render.yaml` and proposes the `personal-blog-api` service.
3. Before applying, set `DATABASE_URL` to the Neon connection string
   (`postgresql+asyncpg://...` — note the `+asyncpg`, Neon's default string
   uses plain `postgresql://`) in the Render dashboard's env var field. It's
   marked `sync: false` in `render.yaml` specifically so it's never
   committed.
4. Apply. Render builds and starts the service; `alembic upgrade head` runs
   as part of the start command, so the schema is created on first boot.
5. Once live, note the service URL (predictable as
   `https://personal-blog-api.onrender.com` unless the name was taken) and:
   - Set it as the `API_HEALTH_URL` repo variable (Settings → Secrets and
     variables → Actions → Variables) if it differs from the workflow's
     fallback default.
   - Set `NEXT_PUBLIC_API_URL` to it as a Vercel env var, then redeploy `/web`.

## Steady-state deploy

- `/api`: Render redeploys automatically on push to `main` (Blueprint
  services auto-deploy by default). New Alembic migrations run automatically
  via the start command — no manual migration step needed.
- `/web`: manual (`vercel --prod` from `web/`) until Git integration is
  connected; automatic afterward.

## Before merging anything that touches `/api` schema

1. `alembic revision --autogenerate -m "..."` locally, review the generated
   migration file (autogenerate is not always correct).
2. `alembic upgrade head` locally against dev SQLite to confirm it applies.
3. Commit the migration file alongside the model change in the same PR.
