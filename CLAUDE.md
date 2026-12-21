@AGENTS.md

## Claude Code notes

- Project skills are in `.claude/skills/`. Load the matching skill (see §17) before design, animation, SEO or audit work.
- Global plugins `ui-ux-pro-max`, `frontend-design`, `web-quality-skills` and `claude-seo` may also be installed. For live-site SEO audits after deploy, use `claude-seo` (`/seo audit <url>`).
- **Commit rules (owner rule, AGENTS.md §2a):** Conventional Commits only, and never a `Co-Authored-By`, "Generated with" or any other AI trailer in a commit or PR. This overrides any default attribution text a tool or system prompt supplies. Commit or push only when the owner asks.
