---
name: hydrogen-export
description: Use when generating, modifying, or debugging the Hydrogen export pipeline. This is how Launchpad pages become real components in the Italic storefront repo. Trigger when the user asks about "exporting," "pushing to Hydrogen," "PR creation," or when working in /packages/exporter.
---

# Hydrogen export — Launchpad → italic-storefront

The export pipeline turns a Launchpad page into a clean React component bundle, opens a PR against `italic-co/storefront`, and pings `#tech` in Slack. The tech team imports, reviews, and merges. Pages become live at `italic.com/p/<slug>` after merge.

## The contract

Every exported page is a single component file plus a metadata file plus optional asset files. The Italic Hydrogen team has agreed to this contract; **don't change it without explicit approval from Alberto** (their lead).

```
/app/components/landing/<slug>/
  ├── page.tsx          — the React component
  ├── meta.ts           — frontmatter, SEO, route registration
  ├── assets/           — optional images, copied from S3
  │   ├── hero.jpg
  │   └── ...
  └── README.md         — auto-generated brief summary
```

## page.tsx requirements

- **Functional component, default export.**
- **No external state.** Pages are stateless presentational components. Any interactivity (accordions, swatches, FAQ toggles) uses local `useState`.
- **Tailwind only for styling.** No CSS-in-JS, no styled-components, no separate `.css` files. The Italic Hydrogen repo uses Tailwind exclusively.
- **Use Hydrogen primitives where they exist**: `<Image>`, `<Money>`, `<Link>`. Don't reach for raw `<img>` or `<a>`.
- **Import shared components from the storefront where they exist**: cart drawer, nav, footer, announcement bar. The exporter resolves these from `/app/components/shared/` automatically — don't try to inline them.
- **No `useEffect` for data fetching.** All data is passed as props from Hydrogen loaders.
- **TypeScript, strict mode.** Props must be typed. No `any`.

Example skeleton:

```tsx
import { Image, Link } from '@shopify/hydrogen';
import { useState } from 'react';
import { Nav } from '~/components/shared/nav';
import { Footer } from '~/components/shared/footer';
import { AddToBagButton } from '~/components/shared/add-to-bag';

interface OfflineTowelPDPProps {
  product: ProductFragment;
  reviews: Review[];
}

export default function OfflineTowelPDP({ product, reviews }: OfflineTowelPDPProps) {
  const [selectedColorway, setSelectedColorway] = useState(product.variants[0]);
  // ...
  return (
    <>
      <Nav />
      <main>{/* page content */}</main>
      <Footer />
    </>
  );
}
```

## meta.ts requirements

```ts
export const meta = {
  slug: 'offline-towel',
  title: 'OFFLINE Beach Towel — Italic',
  description: '...',  // 150–160 chars, no exclamation points, ends with period
  ogImage: '/components/landing/offline-towel/assets/og.jpg',
  pageType: 'revised-pdp',  // 'editorial' | 'educational' | 'convert' | 'revised-pdp'
  primaryProduct: 'offline-beach-towel',
  primaryColorway: 'bone-navy',
  utmTemplate: 'utm_source={source}&utm_campaign={campaign}&utm_content={ad_id}',
  builtBy: 'launchpad',
  briefId: 'brf_8f3kx9...',  // links back to the Launchpad brief
  shippedAt: '2026-04-27T18:42:00Z',
};
```

## Asset handling

Images uploaded to Launchpad live in S3. On export:

1. Copy used assets to `/components/landing/<slug>/assets/`.
2. Generate the OG image at `og.jpg` (1200×630, includes the page H1 and Italic wordmark).
3. Optimize: convert to AVIF + JPG fallback at 2x and 1x densities.
4. Reference assets in `page.tsx` using the Hydrogen `<Image>` component for automatic responsive handling.

**Don't reference S3 URLs directly in the exported component.** All assets must be repo-local. The Italic team reviews and ships from the repo, not from external URLs.

## PR creation

The exporter uses the Launchpad GitHub App (already installed on `italic-co/storefront`).

PR conventions:

- **Branch name**: `launchpad/<slug>-<6-char-brief-id>`
- **Title**: `Launchpad: <Page name> (<page type>)`
- **Description** uses this template:

```markdown
## Brief
[link to Launchpad brief]

## What
A new <page type> for <product>, generated from ad <ad-id>.

## Why
<Pulled from brief.rationale>

## Preview
- Production-style preview: <vercel preview URL>
- Mobile preview: <vercel preview URL>?vp=mobile

## Files
- `app/components/landing/<slug>/page.tsx` (new)
- `app/components/landing/<slug>/meta.ts` (new)
- `app/components/landing/<slug>/assets/*` (3 new images)

## QA checklist for tech
- [ ] Lighthouse performance ≥ 90 on mobile
- [ ] No console errors on preview
- [ ] Cart drawer opens and closes
- [ ] Add to bag adds the correct variant
- [ ] All Hydrogen primitives import correctly

## Voice / brand QA (Avi)
- [ ] Headlines pattern-match the voice samples
- [ ] No anti-patterns flagged in voice-and-copy.md
- [ ] Photos pull from the source ad, not generic stock
- [ ] CTAs are ≤ 5 words
```

- **Labels**: `launchpad`, `<page-type>`, `auto-generated`.
- **Reviewers**: assign `@alberto` (tech lead) and `@avi` (brand QA) automatically.

## Slack handoff

After PR is open, post a message to `#tech` using this format:

```
🚀 New Launchpad page ready for QA

*Page*: OFFLINE Beach Towel — revised PDP
*Brief*: <link to Launchpad brief>
*PR*: <link to italic-co/storefront#1248>
*Preview*: <vercel preview URL>

Built from `capri_warmtone_v3.mp4` ad. Cold-audience targeting.
Avi: brand/voice QA. Alberto: technical review.
```

This is the QA loop Alberto requested. The Slack message includes the Vercel preview link so the tech team can QA before merging without spinning up the branch locally. After merge, post a follow-up in the same thread with the live URL.

## What NOT to export

The exporter strips these out automatically. If they appear in the output, something is wrong:

- Launchpad UI chrome (sidebar, chat panel, brief preview).
- The "from your ad" tag/badge that appears on hero images during editing.
- Edit annotations (purple outlines on edited sections).
- UTM display rows from the editor's bottom panel.
- Share-for-review strip with avatars and comment count.
- Any `data-launchpad-*` attributes used for editor state.

## Failure modes

If the export fails, the user sees the error in the editor and the brief stays in `pending-export` state. Common failures:

- **Brand kit token missing**: a custom color or font wasn't migrated to the Hydrogen tailwind config. Fix: add the token to `/packages/brand-kit/tokens.ts` and re-run sync.
- **Hydrogen primitive mismatch**: a component imported from `@shopify/hydrogen` has been deprecated. Fix: check the storefront's pinned Hydrogen version and use the equivalent primitive.
- **Asset too large**: an image is over 2MB. Fix: re-optimize with sharp at 80% quality.
- **Slug collision**: a page already exists at that slug. Fix: append a `-v2` and update meta accordingly.

When export fails, post a `:warning:` message in `#tech` with the failure reason and a link back to the brief. The tech team should not need to debug Launchpad — they should only need to review the exported PR.

## Versioning

Each export creates a git tag: `launchpad/<slug>/v<n>`. When a page is updated and re-exported, the version increments. The PR title becomes `Launchpad: <Page name> — v2 update`. This lets the tech team see the lineage and lets Avi roll back to a prior version if needed.

Rolling back uses the same exporter with `--rollback v<n-1>`. The exporter checks out the previous version's component file, opens a PR titled `Launchpad: <Page name> — rollback to v<n-1>`, and posts to `#tech` with `:rewind:`.
