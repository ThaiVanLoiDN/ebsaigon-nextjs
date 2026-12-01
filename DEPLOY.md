# Deploying ebsaigon to Vercel

The site is fully static content (Markdown in `content/posts`), with no API and no runtime env vars.
GitHub Actions builds it with the Vercel CLI and uploads the result, so Vercel's Git integration is not needed.

| Event | Result |
|---|---|
| Pull request | [ci.yml](.github/workflows/ci.yml) (lint + build) and a preview deployment; the URL is in the run's **Summary** |
| Push to `develop` | CI only |
| Push / merge to `master` | CI, then production deployment if it passes |

## First-time setup

1. Push the repo to GitHub (`git remote add origin <url>` then push `develop` and `master`).
2. Link the Vercel project from this folder; this creates `.vercel/project.json` (ignored by git):
   ```bash
   vercel login
   vercel link --yes --project ebsaigon
   cat .vercel/project.json   # orgId and projectId
   ```
3. Create a token at https://vercel.com/account/tokens.
4. In GitHub → **Settings → Secrets and variables → Actions**, add:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID` (`orgId` from step 2)
   - `VERCEL_PROJECT_ID` (`projectId` from step 2)
5. In Vercel → project → **Settings → Git**, leave the repository disconnected (otherwise every push deploys twice).
6. Add the domain `ebsaigon.com` in Vercel → **Domains** and point DNS to it.

## Branch flow

`feature → develop` (CI) → pull request `develop → master` (CI + preview) → merge (production).
