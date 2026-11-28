# tdd

## Repository layout

```txt
frontend/   Next.js 16 application (App Router, TypeScript, Tailwind v4)
```

## Getting started

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

See `frontend/README.md` for the architecture and available scripts.

## CI

Pull requests to `main` run typecheck, lint, tests and build via
`.github/workflows/ci.yml`. See `.github/BRANCH_PROTECTION.md` to make the
`CI / CI` check mandatory before merging.
