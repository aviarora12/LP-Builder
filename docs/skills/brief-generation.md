---
name: brief-generation
description: Use when working on the AI logic that reads an ad and generates a page brief. Triggered when modifying /packages/page-engine/brief.ts, the brief schema, the ad-analysis pipeline, or the page-type recommendation engine. Read this in addition to the relevant page-type skill (pdp-page, editorial-page, etc.) when working on what gets fed into them.
---

# Brief generation — from ad to approved spec

The brief is the centerpiece of Launchpad. Everything downstream (page generation, chat edits, Hydrogen export) flows from an approved brief. Generating a good brief is the highest-leverage task in the system.

## Pipeline

```
1. Ad ingestion          (file or URL → S3 + metadata extraction)
2. Multimodal analysis   (Claude reads frames + copy + targeting notes)
3. Page-type recommendation  (educational | editorial | convert | revised-pdp)
4. Brief draft           (sections, copy seeds, visual direction, UTM)
5. Brief surfaced to user with one open question
6. User approves → page generates
   User edits → brief updates → page regenerates
```

## Brief schema

```ts
interface Brief {
  id: string;                  // brf_xxx
  createdAt: ISO;
  status: 'draft' | 'approved' | 'pending-export' | 'shipped';

  // Source ad
  ad: {
    fileKey: string;           // S3 key
    fileType: 'video' | 'image' | 'carousel';
    duration?: number;         // for video, seconds
    aspectRatio: string;       // "9:16", "4:5", etc.
    primaryText: string;       // ad copy
    headline?: string;
    cta?: string;
    metaAdLibraryUrl?: string;
    targetingNotes?: string;   // user-provided
  };

  // Read of the ad
  read: {
    hookAngle: 'functional' | 'lifestyle' | 'price' | 'social-proof' | 'aesthetic';
    tone: string[];            // e.g. ["warm", "confident", "factory-direct"]
    primaryProduct: string;    // SKU or product slug
    audience: 'cold' | 'warm' | 'retarget';
    detectedHooks: string[];   // ranked, lead first
    rationale: string;         // why this read, in one sentence
  };

  // Page type
  pageType: 'educational' | 'editorial' | 'convert' | 'revised-pdp';
  pageTypeConfidence: number;  // 0–1
  pageTypeRationale: string;
  alternativePageTypes: Array<{ type: string; cvrIfTried: number | null }>;

  // The actual page spec
  spec: {
    hero: {
      eyebrow: string;
      headline: string;
      headlineItalics: number[];  // word indices
      subhead?: string;
      cta: string;
    };
    sections: Array<{
      kind: 'manifesto' | 'rules' | 'stats' | 'editorial-spread' | 'frame-strip' | 'editorial-column' | 'shop' | 'closing' | 'reviews' | 'faq' | 'care' | 'related';
      order: number;
      props: Record<string, unknown>;
    }>;
    closing: {
      headline: string;
      cta: string;
    };
  };

  // Visual direction pulled from ad
  visualDirection: {
    palette: string[];         // 5 hex codes sampled from ad
    paletteSource: string;     // "Sampled from frames 0:02, 0:08, 0:13"
    frames: Array<{
      timestamp: number | null;  // for video
      role: 'hero' | 'detail' | 'lifestyle';
      s3Key: string;
    }>;
  };

  // URL & tracking
  url: {
    slug: string;              // /p/<slug>
    utmTemplate: string;
  };

  // The single question the AI is least sure about
  openQuestion: {
    question: string;
    options: string[];
    defaultIndex: number;
  } | null;
}
```

## Page-type recommendation logic

Given a `brief.read`, the recommender picks page type using these rules in order:

1. **Cold audience + functional hook** → `educational`
2. **Cold audience + lifestyle/aesthetic hook** → `editorial`
3. **Warm/retarget + price hook** → `convert`
4. **Retarget + product is in the catalog and has an existing PDP** → `revised-pdp`
5. **Warm + social-proof hook** → `editorial`
6. **No clear signal** → `editorial` (default; highest avg CVR for Italic)

Then weight by past performance for similar Italic pages:

```
adjustedScore = baseRuleScore * (pastCVR / overallAvgCVR)
```

If past performance flips the recommendation (e.g., rule says `educational` but past educational pages for similar products have run below average), surface this in `pageTypeRationale`:

> "Functional hook + cold audience usually = educational, but Italic's last 3 educational towel pages averaged 1.8% CVR vs 3.4% for editorial. Recommending editorial."

This is the **performance-driven recommender** Avi specifically asked for. It's not just a rule engine — it's a feedback loop. Always include `alternativePageTypes` with each option's expected CVR so the user can override with data.

## The "open question" — surfacing uncertainty

The brief surfaces ONE question. This is the AI's "least sure" moment. Examples that work:

- *"The ad emphasizes both absorbency and price. I led with absorbency since cold-audience educational pages win on the why-not-the-deal — but Capri's price gap is also strong. Want to flip it?"*
- *"This reads as both editorial (mood-driven) and convert (price-anchored). Editorial wins for cold audience; convert wins for retargeting. Which audience are you targeting first?"*
- *"The wordmark is the visual hero of the ad, but the product is the towel. I led with the wordmark in the hero. Risk: shoppers don't know what they're buying until scroll 2. Lead with product instead?"*

Rules for the question:

1. **Exactly one question.** More than one means the AI hasn't done its job.
2. **Two or three options, max.** Always include the "do what I recommended" option as the default.
3. **The question is about a real tradeoff**, not a confirmation. "Want me to use this color?" is not a real question. "Lead with absorbency or price?" is.
4. **If the AI is confident in everything**, the question is `null`. Don't manufacture uncertainty for show.

## Visual direction extraction

For video ads:

1. Extract frames every 2 seconds + 3 evenly distributed key frames.
2. Run perceptual color sampling on each frame (k-means, k=5).
3. Cluster all frame palettes; the centroid 5 colors become `palette`.
4. Pick 3 frames for `frames`: hero (most cinematic), detail (closest crop on product), lifestyle (mid-shot with environment).
5. Annotate each with timestamp and role.

For image ads:

1. Run k-means on the image, k=5.
2. Use the same image as the only `frame`, role = "hero."

For carousel ads:

1. Treat each slide as a frame.
2. Sample palette from all slides combined.
3. Pick the strongest 3 slides for `frames`.

The palette goes into the brief's `visualDirection.palette` field and feeds the page generator. **Pages must use these colors as the primary palette**, supplementing with the brand kit's neutrals (bone, paper, ink). Don't generate pages that look like the ad and pages that look like generic Italic at the same time — the ad's palette wins for that page.

## What gets pre-filled vs left blank

When the user sees the brief for the first time, these are pre-filled:

- Read of the ad (all fields)
- Page type recommendation + alternatives
- Hero copy (drawn from ad copy + voice samples)
- Section outline with copy seeds
- Visual direction (palette + frames)
- URL slug (auto-generated from product + page-type)
- UTM template (default per ad type)

These are left blank or marked optional:

- Targeting notes (user-provided only)
- Custom UTM parameters beyond the default
- Any A/B variant configuration (deferred to v2)

## Editing the brief

The brief is editable inline. Each section has an "edit" affordance. Edits update the brief, then regenerate just the affected sections of the page (not the whole page).

Section-level regeneration uses this contract:

```ts
regenerateSection(briefId, sectionId, edit: {
  field: 'headline' | 'body' | 'cta' | 'props',
  newValue: unknown,
}): Promise<UpdatedBrief>
```

The page editor watches the brief and re-renders only the affected component. Don't rebuild the whole page on a single section edit — that breaks chat continuity and loses scroll position.

## Brief versioning

Each approved-and-shipped brief gets a hash (`brf_xxx`). Subsequent edits via chat in the editor produce new brief versions (`brf_xxx@v2`, `brf_xxx@v3`...). The exported component's `meta.ts` includes the brief version so the tech team can see which brief produced which page.

Rolling back from the editor restores a prior brief version. The page regenerates from that version.

## What NOT to do

- **Don't generate pages without a brief.** Every page must have an approved brief. If the brief schema is missing a field, error out — don't fall back to defaults.
- **Don't mix brief generation with page generation in one model call.** Brief is Sonnet 4.6, page is Sonnet 4.6, but they're separate calls. Keeping them separate makes debugging easier and lets us swap models per task.
- **Don't surface confidence percentages in the UI.** "92% confidence" reads as fake precision. The brief's text rationale does the work.
- **Don't ask the user to label hooks or pick a tone.** That's the AI's job. If the AI can't infer it, the ad is wrong (replace it) or the AI is wrong (debug, don't punt to user).
