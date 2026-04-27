---
name: editorial-page
description: Use when generating or modifying an editorial landing page. Editorial pages are image-first, copy-as-caption, structured like a fashion magazine spread or a swim/resort brand campaign. Trigger when the brief.pageType is "editorial" or the user asks for an "editorial" or "lookbook" page. Do NOT use this skill for educational, PDP, or convert pages.
---

# Editorial landing page — Italic's interpretation

Editorial pages are how Italic launches a collection, lands a story, or sets a mood. They're image-first. The copy is caption-length. The product is incidental to the atmosphere — but it's still being sold.

**Reference brands**: Monday Swimwear, Frankies Bikinis, Hill House Home, Lisa Says Gah, Toteme.
**Anti-references**: Brooklinen, Casper, Allbirds, Outdoor Voices (post-2020). Anything DTC-corporate.

## The aesthetic principle

> Less talking, more atmosphere. The product is the photograph; the copy is the smell test.

A successful editorial page can be read in under 60 seconds and remembered for a week. The text should feel like film titles, museum placards, or magazine pull quotes — never like product copy. If a sentence sounds like it could appear on a Shopify PDP, cut it or rewrite it as a fragment.

## Required structure (in order)

1. **Sticky brand nav with `mix-blend-mode: difference`** — the nav inverts against whatever section it's over. Light on dark photos, dark on bone backgrounds. This is a Monday/Frankies signature.
2. **Hero — full-bleed, single photograph, 100vh** —
   - One large image (or CSS-built scene matching the ad's setting).
   - Edition markers in top-left and top-right corners (e.g., "Volume 01 · Summer 26" / "Made in Portugal"). 10px uppercase, 3px letterspacing.
   - Centered headline at the bottom: product name in Tenor Sans, clamp(48, 9vw, 124px), lowercase except wordmarks.
   - A meta strip below the headline with 3 short fragments separated by middle-dots ("The beach towel · Says it for you · $58").
   - **No CTA in the hero.** The hero is mood. Selling happens later.
3. **Editorial 1 — text + tall photo, 50/50 grid** —
   - Eyebrow numbered "01 — [theme]" (e.g., "01 — A note on being unreachable").
   - One H2 in Tenor Sans, 36–56px. One short paragraph (2–3 sentences). No CTA.
   - Tall photo (4/5.5 ratio) on the other side. Caption bottom-left, format "[number] — [context]".
4. **Quote moment — full-width single editorial pull-quote** —
   - Paper background, 120px vertical padding, centered.
   - Eyebrow ("— On the wordmark") + a single Tenor Sans line, 28–48px.
   - This is the hero of the prose. One sentence. Memorable.
5. **Three-photo grid — film stills** —
   - Three 4/5 photos, no gap (gap: 0, ink background bleeds through subtly).
   - Each photo gets a corner caption with format `<strong>The [theme]</strong>` over `[location/detail] · [time]`.
   - Captions are 9px uppercase, bone-colored, on a 60% ink background with backdrop-blur.
6. **Editorial 2 — reverse grid, fabric/material focus** —
   - Same structure as Editorial 1 but image and text swapped.
   - Eyebrow "02 — [theme]" (e.g., "02 — On the cloth").
   - Two short paragraphs. Establishes material/process.
7. **Specs strip — bone-warm background** —
   - 4 columns. Big serif numbers (clamp 48–76px), uppercase 10px labels.
   - Numbers can include serif italic units ("3×", "68\"").
   - Don't call this section "Specs" or "By the numbers" — no header at all. Just the numbers.
8. **Full-bleed lifestyle photo with overlay quote** —
   - 21/9 aspect on desktop, 4/5 on mobile.
   - Caption top-left, quote bottom-right (max 360px wide, Tenor Sans 18–26px).
9. **Editorial 3 — single statement** —
   - Centered, paper background.
   - One Tenor Sans block, 28–44px. The campaign's tagline distilled to its essence.
10. **Shop module — the ONLY commercial moment** —
    - 50/50 grid: photo left, buy controls right.
    - Tonal/sand background to differentiate from prior sections.
    - Includes: meta line, H2 product name, price + strike-through, body description, 3 colorway swatches, primary CTA + secondary "View details."
    - This is where the page earns its keep. Don't skimp.
11. **Closing — final brand statement** —
    - Ink or stripe-navy background. 21/9 aspect.
    - Eyebrow ("— No notifications past this point —"), one massive serif line ("Be unreachable."), one CTA outline-style.
12. **Footer** — 3 columns: provenance / wordmark / utility.

## Typography rules

- **Display**: Tenor Sans (or Instrument Serif as fallback). Always 400 weight. Use letter-spacing -0.5 to -1.5px for headlines, +6 to +12px for wordmarks.
- **Body**: Inter, 300 weight. Never 400 or higher in body copy.
- **No font weights above 500.** Italic uses lightness as a luxury cue.
- **Sentence case in headlines.** Wordmarks ("OFFLINE", "ITALIC") and edition markers ("VOL 01") get uppercase + wide letterspacing.

## Copy rules

Headlines: 2–8 words. Fragments are fine. Ending with a period is encouraged.

✓ "A towel large enough to make a decision."
✓ "Sold on softness. Built for dry."
✓ "Be unreachable."

✗ "Discover the OFFLINE beach towel collection!"
✗ "Our newest beach towel is here"
✗ "Shop our luxurious Portuguese-made towels today"

Body copy: 2–4 short sentences per block. Period-heavy rhythm. Cuts where you'd normally use a comma.

✓ "We started with a beach towel. We ended with a stance."
✓ "Long-staple Turkish cotton, woven loose at 700 GSM, wide enough that two people fit and one person sprawls. Heavy enough to stay where you put it."

✗ "Made from premium long-staple Turkish cotton, our luxuriously woven 700 GSM beach towel offers an unparalleled experience that will elevate your beach days."

## Photo direction

Pull from the ad whenever possible. When generating, follow the brief's `visualDirection.palette` and `visualDirection.frames` (sampled from ad video timestamps).

Atmospheric beach scenes use this gradient stack:
```css
linear-gradient(180deg,
  #C4D5E0 0%,    /* sky */
  #ABBCCB 32%,
  #6F8B9F 42%,   /* horizon water */
  #B8C4CC 58%,   /* foam */
  #B5A88E 62%,   /* wet sand */
  #C9B898 70%,   /* dry sand */
  #A89578 100%);
```

Add a sand-grain radial-gradient overlay at low opacity:
```css
background-image:
  radial-gradient(circle at 12% 20%, rgba(110,80,50,0.18) 0.5px, transparent 1.5px),
  radial-gradient(circle at 67% 45%, rgba(90,65,40,0.15) 0.5px, transparent 1.5px);
background-size: 80px 80px, 60px 60px;
opacity: 0.5;
```

When showing the product (towel/robe/bedding), use repeating-linear-gradient stripes matching the actual product colorway. The stripe pattern *is* the visual identity.

## What success looks like

An editorial page is succeeding when:
- Time on page > 90 seconds median.
- Scroll depth > 75% for >50% of sessions.
- CVR is in the 3.0–4.0% range for cold audiences.

If the page reads as "tries too hard" or "luxury parody" in QA, the most likely fixes are: cut copy by 30%, increase whitespace, drop one section.

## Common failure modes

- **Too much copy.** If a section has more than 4 sentences total, cut it.
- **Generic stock-photo gradients.** The hero must reference the actual ad's setting. A beach ad gets a beach hero, not an abstract gradient.
- **Decorative italic on entire phrases.** Italic emphasis is for 1–2 words. A whole italic headline reads as a wedding invitation, not a brand.
- **Three-up "feature card" sections** with icons. This is editorial, not a SaaS landing page.
- **CTAs everywhere.** The page has at most 3 CTAs total: shop module, closing section, sticky nav. The hero never has one.
