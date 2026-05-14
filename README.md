# havit-app

Founding scaffold for the Havit product. Boring, portable, single-engineer-friendly.

## Stack

- **TypeScript** (strict) on **Node.js 22 LTS**
- **Next.js 15** (App Router) — UI + API routes in one deployable
- **PostgreSQL 16** (planned, not yet wired) via **Drizzle ORM** when first model lands
- **Vitest** for tests, **ESLint** + **Prettier** for style, **tsc** for types
- **Docker** (multi-stage, `output: "standalone"`) for portable production artifacts
- **GitHub Actions** for CI

Full rationale and where the stack would change for non-SaaS products lives in the bootstrap plan on issue HAV-2.

## Run locally

```bash
nvm use            # picks up Node 22 from .nvmrc
npm ci
npm run dev        # http://localhost:3000
```

Health check: `GET /api/health` returns `{ "status": "ok", ... }`.

## Useful scripts

```bash
npm run lint       # ESLint (flat config, next/core-web-vitals + next/typescript)
npm run typecheck  # tsc --noEmit
npm test           # Vitest (watch)
npm test -- --run  # Vitest, single pass (CI-style)
npm run build      # Production build, emits .next/standalone
npm run format     # Prettier
```

## CI

`.github/workflows/ci.yml` runs on push and PR to `main`:

1. install
2. lint
3. typecheck
4. test
5. build

## Deploy (not wired yet)

The production artifact is a single OCI image built from the repo's `Dockerfile`. The intended target is a managed container host (Fly.io as the default candidate, Render or a Hetzner VM as fallbacks) with managed Postgres. Deploys will trigger from a `main` tag: CI builds the image, pushes to GHCR, the host pulls and rolls. CD job is intentionally not committed yet — it lands when we pick a host.

## License

Placeholder `UNLICENSED` until the board picks one. See `LICENSE`.
