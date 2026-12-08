# William Decatoire — Portfolio

A personal Software and Backend Engineering portfolio built with Next.js and TypeScript. Featured public work: Payment & Ledger System, Distributed Systems Reliability Testing, AI Task Execution Platform, and Automated Infrastructure & CI/CD. Each case study distinguishes implemented work from plans, local experiments from production evidence, and public references from private source.

See [Product requirements](PRD.md) for scope, acceptance criteria and limitations.

## Run locally

Use Node.js 24 and pnpm 11.25.0.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`.

## Verify

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm exec playwright install --only-shell chromium
pnpm test:e2e
```

## Update project content

Edit `src/content/projects.ts`. Keep descriptions of planned work in future tense. Add a verified section only after its architecture, tests, measurements, or incident results are supported by the actual project. Use `status: "completed"` and a dated `completionNote` only when completion is verified; `scope` and `validation` then render as implemented work and results. Add a repository URL only when the project repository is publicly accessible.

## Deploy

Connect the GitHub repository to Vercel and select `main` as the production branch. Vercel will create preview deployments for pull requests and production deployments from `main`.

For canonical URLs and the sitemap, set `SITE_URL` to the production origin (for example, `https://your-site.vercel.app`) in the Vercel project. If Vercel exposes `VERCEL_PROJECT_PRODUCTION_URL`, the site can use that automatically. Verify `/robots.txt`, `/sitemap.xml`, the homepage canonical URL, and each project canonical URL on the production deployment.
