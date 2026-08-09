---
name: deploy
description: Use when the user wants to deploy or ship changes to production for this blog (frontend and/or backend).
---

Two independently deployed services. Neither has been connected to a hosting
provider yet — do first-time setup once, then every merge to `main`
auto-deploys.

## First-time setup (do once, ask before creating external accounts/resources)

1. **Database**: create a free Postgres instance (Neon or Supabase). Copy the
   connection string.
2. **`/api`**: deploy to a host that won't cold-start-sleep a public demo
   (Oracle Cloud Always-Free VM preferred over Render/Fly free tiers, which
   sleep). Set `DATABASE_URL` and `CORS_ORIGINS` as platform env vars — never
   in a committed file. Run `alembic upgrade head` against the prod DB once.
3. **`/web`**: import the repo into Vercel, set root directory to `web`. Set
   `NEXT_PUBLIC_API_URL` to the deployed API's URL as a Vercel env var.
4. **GitHub branch protection**: require the `web` and `api` CI jobs plus the
   `gitleaks` job to pass before merge to `main`.

## Steady-state deploy

Both are CI/CD from `main` once connected — merging a PR is the deploy:

- `/web`: Vercel redeploys automatically on push to `main`.
- `/api`: depends on the chosen host's deploy hook (e.g. a GitHub Actions
  step or the platform's git-push-to-deploy). If a new Alembic migration
  was added, run `alembic upgrade head` against prod as part of that deploy
  — migrations do not run themselves.

## Before merging anything that touches `/api` schema

1. `alembic revision --autogenerate -m "..."` locally, review the generated
   migration file (autogenerate is not always correct).
2. `alembic upgrade head` locally against dev SQLite to confirm it applies.
3. Commit the migration file alongside the model change in the same PR.
