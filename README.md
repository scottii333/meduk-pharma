# Meduk Pharma

Company website for **Meduk Pharma**, a UK-based pharmaceutical company and member of Midline Investment LLC. Production domain: https://medukpharma.com.

Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS v4 and GSAP.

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

## Publish on cPanel

The site is a static export: no Node server is needed.

```bash
npm run package    # builds and writes meduk-pharma-site.zip
```

1. In cPanel open **File Manager**, go to `public_html` (or the folder of the domain) and upload `meduk-pharma-site.zip`.
2. Extract it there, so `index.html` and `.htaccess` sit directly in the folder. Turn on "Show Hidden Files" to see `.htaccess`.
3. Make sure the domain has an SSL certificate (cPanel **SSL/TLS Status**, AutoSSL). `.htaccess` sends every visit to `https://medukpharma.com`.
4. Open the site, then check `/robots.txt` and `/sitemap.xml`.

Each update: run `npm run package` again and upload over the old files. Set `NEXT_PUBLIC_SITE_URL` before building if the site is first shown on another address.

## Rules

[AGENTS.md](AGENTS.md) is the single source of project rules (design, code, performance, accessibility, SEO and commits). `CLAUDE.md` points to it.

Commits follow Conventional Commits with no AI attribution; `.husky/commit-msg` enforces it.
