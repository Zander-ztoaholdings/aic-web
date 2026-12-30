# Staging and releases

`main` is the live site: Coolify deploys every change to it to
aiccertified.cloud. `staging` is where changes are gathered and checked first.
Every production release is tagged. The platform repository works the same way.

A staging **site** at staging.aiccertified.cloud, deploying from `staging`,
needs its own app and database in Coolify (settings at the end of this page).
Until it is confirmed running, check a change on your own machine: see step 5.

## Branches

| Branch | Lives | Deploys to | Changed by |
|---|---|---|---|
| `main` | Always | Production | Pull request from `staging` only |
| `staging` | Always | The staging site, once it is set up | Pull requests from task branches |
| `o1/agent-queue` and so on | One task | Nowhere | Commits while the task is worked on |

A task branch is named after the objective it serves and the task:
`o<objective number>/<short-task-name>`, for example `o1/agent-queue` or
`o2/cems-onboarding`. Work that belongs to no objective uses `fix/<name>` or
`chore/<name>`. One task, one branch. A branch lives only as long as its task;
if a task would take more than a few days, split it.

**Only `main` and `staging` stay.** When a pull request into `staging` is merged,
`.github/workflows/tidy-branches.yml` deletes its branch. Push work the day you
do it, so nothing exists only on one computer. If a pull request is closed
without merging, delete its branch once nobody needs the work.

## The flow for one task

1. **Branch** from the latest `staging`:
   ```
   git checkout staging && git pull
   git checkout -b o1/agent-queue
   ```
2. **Work and commit** on the branch. Push it: `git push -u origin o1/agent-queue`.
3. **Open a pull request into `staging`.** Fill in the template: the vault task,
   what changed, and the migrations it needs. CI runs on the pull request.
4. **Merge only when type check, lint, tests and the build are green.**
5. **Check the change on staging.** On your own machine:
   `git checkout staging && git pull && npm ci && npm run build && npm start`,
   then open http://localhost:3000. Once the staging site runs: apply any
   migration to the staging database, then open https://staging.aiccertified.cloud.
6. **If it is wrong**, fix it on a new branch from `staging` and repeat. Nothing
   reaches production until step 7.

A task may merge before its objective is finished, so each merge must leave the
app working. An unfinished feature stays out of the menu, or behind a setting,
until its last task lands.

## Releasing to production

7. **Run any migration on production first** (docs/DATABASE.md says how), and
   tick it in the pull request.
8. **Open a pull request from `staging` into `main`.** Zander reviews it and,
   when CI is green, merges it on GitHub with **Create a merge commit** (a squash
   makes the next release look like a conflict). Coolify deploys `main` to the
   live site.
9. **The release is tagged by itself.** `.github/workflows/release.yml` tags
   every change to `main` (`v2026.11.06`, then `v2026.11.06.2` for a second
   release that day). It also opens an issue and fails if anything reaches
   `main` without a release pull request from `staging`.
10. **Check production** (`/api/health`, and the change itself).

## Going back

To return production to the last good release, redeploy its tag in Coolify, or
open a pull request that reverts the bad merge. Migrations are additive, so the
older code still runs against the newer database.

## Staging site settings (Coolify, staging app only)

| Variable | Value |
|---|---|
| `AIC_ENV` | `staging` (adds a noindex header to every response) |
| `DATABASE_URL` | a separate staging database, **never production**: the contact, intake and Aware forms write to it. Leave it unset until that database exists: until then the register and forms cannot read or save. |
| `PLATFORM_INTERNAL_URL` | the staging platform's internal address, or unset |
| `NEXT_PUBLIC_PLATFORM_URL` | the staging platform's address, or production's if there is none (the log in link only) |
| `NEXT_PUBLIC_GA_ID` | unset, so staging visits stay out of the live figures |
| `RESEND_API_KEY` | a separate key, or unset so no email is sent |
| `NOTION_CONTACT_DATABASE_ID` | unset, so test enquiries do not reach the real list |

Turn on Coolify's basic-auth protection as well; the noindex header is the
backstop if it is ever switched off.

## Data

The staging database holds schema and test data only. Never copy production
client data into it.
