# personal-blog

A personal blog. Posts are MDX files versioned in git; a small FastAPI
backend handles the parts that don't fit in git-versioned content (currently:
per-post view counts).

- `web/` — Next.js 16 (App Router, TypeScript, Tailwind)
- `api/` — FastAPI (Python 3.12, SQLAlchemy async, Alembic)

See [`CLAUDE.md`](./CLAUDE.md) for the git/commit/secrets rules this repo
enforces, and [`.claude/skills/`](./.claude/skills) for the publish/deploy
runbooks.

## Local development

### Prerequisites

- Node.js 22+
- Python 3.12+
- `npm install` at the repo root once, to enable the commit-msg/pre-commit
  git hooks (`husky` + `commitlint`).

### Frontend (`web/`)

```bash
cd web
npm install
cp .env.example .env.local
npm run dev
```

Runs at http://localhost:3000.

### Backend (`api/`)

```bash
cd api
python -m venv .venv
.venv/Scripts/activate   # or: source .venv/bin/activate on macOS/Linux
pip install -e ".[dev]"
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload
```

Runs at http://localhost:8000. Health check: `GET /health`.

### Tests

```bash
cd api && pytest
cd web && npm run lint && npm run build   # build includes the TypeScript check
```

## Deployment

- `web/` deploys to [Vercel](https://vercel.com), root directory `web`,
  triggered on every push to `main`.
- `api/` deploys to [Render](https://render.com) (config in
  [`render.yaml`](./render.yaml)), kept warm by the `keep-alive` GitHub
  Actions workflow so the free tier doesn't cold-start on a recruiter's
  first click.
