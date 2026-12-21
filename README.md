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

## Rules

[AGENTS.md](AGENTS.md) is the single source of project rules (design, code, performance, accessibility, SEO and commits). `CLAUDE.md` points to it.

Commits follow Conventional Commits with no AI attribution; `.husky/commit-msg` enforces it.
