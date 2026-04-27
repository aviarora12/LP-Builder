# Launchpad — project context

You are working in the Launchpad codebase. Launchpad is an internal tool at Italic that turns ad creative into landing pages, revised PDPs, and editorial pages, then exports them to the Italic Hydrogen storefront for the tech team to import.

Read this file in full before starting any task. Then read the relevant skill file in `/docs/skills/` for the specific area you're working on.

## What Launchpad is

A growth-team tool. The user uploads an ad (image, video, or Meta Ad Library URL). Launchpad reads the creative + ad copy, recommends a page format (educational, editorial, convert, revised PDP), and generates a brief. The user approves or edits the brief, then Launchpad generates the page. Editing happens through chat. When the user is satisfied, Launchpad exports a clean React + Tailwind component bundle to the Italic Hydrogen repo as a PR.

The user is **Avi**, head of growth at Italic. He has a strong bias toward speed, terse direct communication, and minimal friction. He pushes back fast when output doesn't match reality. Optimize for fewer clicks and clearer outputs over comprehensive feature coverage.

## Tech stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite. Deployed on Vercel.
- **Backend**: Node 20, tRPC, Postgres (via Prisma), object storage on S3.
- **AI**: Anthropic API (Claude Sonnet 4.6 for generation, Haiku 4.5 for classification).
- **Auth**: Clerk.
- **Hydrogen export**: writes to a separate Italic-controlled repo via GitHub App (`italic-co/storefront`).

## Repo structure

```
/apps/web              — Next.js app router frontend
/apps/api              — tRPC API server
/packages/page-engine  — generation logic, component library, brief schema
/packages/brand-kit    — Italic-specific tokens, voice rules, sample library
/packages/exporter     — Hydrogen export (component generator, GitHub App)
/docs/skills           — markdown skill files for Claude Code (start here)
```

## How to use these docs

When you (Claude Code) are asked to do anything in this repo:

1. Read `CLAUDE.md` (this file) for project context.
2. Read the skill file in `/docs/skills/` matching the task. Skills are single-purpose:
   - `pdp-page.md` — building or modifying revised PDPs
   - `editorial-page.md` — building or modifying editorial landing pages
   - `educational-page.md` — building or modifying educational landing pages
   - `convert-page.md` — building or modifying convert (PDP+) landing pages
   - `brief-generation.md` — how the AI reads an ad and generates a brief
   - `hydrogen-export.md` — exporting components to the Hydrogen storefront
   - `chat-edits.md` — applying user edits via chat
   - `voice-and-copy.md` — Italic's voice rules and approved sample library
3. If the task spans multiple areas, read all relevant skills.
4. Match existing patterns. Don't introduce a new component library, state manager, or styling approach without asking.

## Hard rules

These apply everywhere. They reflect things Avi has pushed back on repeatedly.

- **No exclamation points in any user-facing copy.** Ever.
- **No ALL CAPS for urgency.** Use Tenor Sans display + spacing instead.
- **No parenthetical discounts** ("(Plus, 30% off)"). Discounts are anchors, not asides.
- **No emoji in headlines, body copy, or buttons.** Edition markers, numbered sections, and serif italics carry the "premium" load.
- **Don't use generic AI patterns**: purple gradients on white, "Get started today" CTAs, three-up feature cards with icon-text-text. If you find yourself reaching for them, stop and re-read the editorial / PDP skill.
- **Italics for emphasis on 1–2 words per headline only.** Never italicize a whole headline.
- **Sentence case everywhere except wordmarks and edition markers.** Never Title Case.
- **No tracked-changes or hidden-state UI.** When something changes (chat edit, version restore), surface it explicitly with an inline action receipt.

## Italic brand quick reference

- **Tone**: factory-direct, lifestyle-first, quietly confident. We sell the experience of better materials, then the price argues itself.
- **Display font**: Tenor Sans (web) / Instrument Serif (when Tenor unavailable). Always 400 weight. Letterspacing 6–12px on wordmarks, -0.5px on headlines.
- **Body font**: Inter, 300 or 400.
- **Color tokens**: bone (#EFE8DA), paper (#F5F0E4), ink (#1A1611), stripe-navy (#1B2640), terracotta-accent (#D85A30). See `/packages/brand-kit/tokens.ts` for the full set.
- **Reference brands**: Monday Swimwear, Frankies Bikinis, Glossier, Mejuri, Hill House Home, Rhode. We do not aspire to look like Brooklinen, Casper, or any DTC bedding brand.

## Workflow

- **Branching**: `feat/<area>-<short-description>` or `fix/<area>-<short>`. Avi reviews PRs by description, not commit history; write tight PR descriptions with a "what / why / screenshots" structure.
- **Preview deploys**: every PR gets a Vercel preview URL. Avi QAs from preview, not from local.
- **QA loop**: when a PR is preview-ready, fire a Slack message in `#tech` with the preview link. Use the format described in `/docs/skills/qa-handoff.md`.
- **No silent migrations**: if a change touches the brief schema, brand kit tokens, or the Hydrogen export contract, flag it explicitly in the PR description.

## Out of scope (for now)

Don't build these without asking — they've been discussed and deferred:
- Multi-brand support (Launchpad is Italic-only for v1).
- Scheduled publishing / unpublishing.
- A/B test orchestration inside Launchpad (we use the existing tooling).
- Custom domains per page (everything lives at italic.com/p/<slug>).
- Automatic UTM injection in exported components (UTMs are surfaced in the editor for copy-paste; not embedded).

## When in doubt

Ask Avi in the PR description. He prefers a one-line clarifying question over a wrong assumption built into 200 lines of code.
