# Launchpad docs

Markdown context files for Codex / Claude Code when building and maintaining Launchpad. These are loaded as "skills" — Claude reads the relevant ones before starting any task.

## Read order

1. **`CLAUDE.md`** (root context) — project overview, tech stack, hard rules, brand quick reference. Always read first.
2. **Task-specific skills** — read the one matching what you're working on:

| Working on | Read |
|---|---|
| Building a revised PDP | `skills/pdp-page.md` + `skills/voice-and-copy.md` |
| Building an editorial landing page | `skills/editorial-page.md` + `skills/voice-and-copy.md` |
| Generating or modifying briefs | `skills/brief-generation.md` |
| Hydrogen export pipeline | `skills/hydrogen-export.md` + `skills/qa-handoff.md` |
| Chat panel / edit application | `skills/chat-edits.md` + `skills/voice-and-copy.md` |
| Slack notifications / QA handoff | `skills/qa-handoff.md` |
| Any user-facing copy at all | `skills/voice-and-copy.md` |

## Why markdown skills?

Three reasons, per Alberto's pitch:

1. **Precise instructions on how things get built.** Italic has internal patterns (PDP structure, voice rules, export contracts) that aren't obvious from the codebase alone. Skills make them explicit.
2. **Safety net.** When Codex or Claude Code is generating code, the skill provides guardrails. Less drift, fewer "this looks AI-written" PRs.
3. **Fewer user interventions.** Avi shouldn't need to push back on the same things repeatedly. If he's pushed back twice on something, it goes in a skill.

## How to update

Skills evolve as the product does. Rules:

- **Update on disagreement, not agreement.** If Avi pushes back on something and the existing skill should have caught it, update the skill.
- **Update on shipped wins.** If a page hits >3% CVR with a pattern not in the skills yet, capture it.
- **Don't bloat.** Skills should be readable in under 10 minutes. If a skill is over 500 lines, split it.
- **Cite real examples** in skills wherever possible. "Riviera launch hit 3.1% CVR with this pattern" beats "this pattern works."

## Versioning

Skills are versioned with the codebase. The CLAUDE.md frontmatter includes a `lastUpdated` field. Major changes require a one-line note at the top of the file.

## Out of scope

These are not skills (they're either too small or live elsewhere):

- Tailwind config — lives in `/apps/web/tailwind.config.ts`
- Brand kit tokens — lives in `/packages/brand-kit/tokens.ts`
- Voice samples library — JSON file at `/packages/brand-kit/voice-samples.json`, referenced from `voice-and-copy.md`
- Database schema — Prisma schema at `/apps/api/prisma/schema.prisma`
