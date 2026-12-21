# Meduk Pharma

Company website for **Meduk Pharma**, a UK-based pharmaceutical company and member of Midline Investment LLC. Production domain: https://medukpharma.com.

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4 and GSAP.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Node 26 (see `.nvmrc`).

## Scripts

| Command                                    | What it does                               |
| ------------------------------------------ | ------------------------------------------ |
| `npm run check`                            | ESLint, typecheck, Prettier check and Knip |
| `npm run test`                             | Vitest unit and component tests            |
| `npm run test:e2e`                         | Playwright: responsive, a11y, SEO, runtime |
| `npm run test:visual`                      | Playwright visual baselines                |
| `npm run build && npm run test:lighthouse` | Lighthouse CI against the mobile budgets   |
| `npm run test:all`                         | check, unit, e2e and visual in one go      |

## Deploy on Vercel

1. In Vercel choose **Add New, Project** and import the GitHub repo `scottii333/meduk-pharma`. Vercel detects Next.js; keep the default settings.
2. Open **Settings, Domains** and add `medukpharma.com` (and `www.medukpharma.com`, which redirects to it).
3. Add the DNS records Vercel shows at the place the domain's DNS is managed (cPanel Zone Editor or the registrar). Remove any old A or CNAME record for the same names first.
4. Every push to `main` deploys on its own. No environment variable is needed; `NEXT_PUBLIC_SITE_URL` only matters for a preview address.

## Rules

[AGENTS.md](AGENTS.md) is the single source of project rules (design, code, performance, accessibility, SEO and commits). `CLAUDE.md` points to it.

Commits follow Conventional Commits with no AI attribution; `.husky/commit-msg` enforces it.
