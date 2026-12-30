# AGENTS.md: AIC website

Read this first, whatever tool you are. People should start with [README.md](README.md) and [docs/](docs/README.md).

## What this is

The public website at aiccertified.cloud: one Next.js 15 app, Node 22, npm. **`main` is the live site**: Coolify deploys every change to it. The PostgreSQL database is shared with the platform (`aic-platform`, app.aiccertified.cloud), so treat it as production.

## Commands

```bash
npm run dev          # http://localhost:3000
npm run type-check
npm run lint
npm test
npm run build
```

## How work moves (docs/STAGING.md)

The same as the platform repository.

1. **One task, one branch,** cut from the latest `staging`: `o<n>/<task>`, `fix/<what>` or `chore/<what>`. It is deleted by itself once merged, so only `main` and `staging` stay. Never commit to a local `main`, and push your branch the day you work on it.
2. **Run type-check, lint, tests and the build** before every push.
3. **Open a pull request into `staging`** and fill in the template. Merge it only when every CI check is green.
4. **Release:** a pull request from `staging` into `main`, which only Zander merges, with a merge commit. `.github/workflows/release.yml` tags it.
5. **Never push to `main` or force-push a shared branch,** and never open a pull request into `main` other than the release.
6. Dependabot opens its pull requests against `staging` and skips major versions; a major upgrade is its own planned task.

## Rules that matter

- The house rules in [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) apply: page metadata, input validation, rate limits, no raw personal data.
- **Never point a laptop, a test or a staging site at the production database.** The forms write to it.
- **Never present something invented as fact.** Every figure and claim on the site is real.
- **Independence wording:** AIC records and tracks; it never consults and never certifies its own tools' output.
- Plain sentences, no em dashes in docs, comments or copy. Dates as 30 Oct 2026.
