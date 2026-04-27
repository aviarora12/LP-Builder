---
name: pdp-page
description: Use when generating or modifying a revised PDP (Product Detail Page+). PDPs replace or enhance the existing Italic Shopify PDP — they keep the buy-decision architecture (gallery + sticky buy box, accordions, reviews) but elevate the visual register to match the editorial energy of the source ad. Trigger when the brief.pageType is "revised-pdp" or the user asks for a "PDP," "product page," or "revised PDP."
---

# Revised PDP — how Italic does it

A revised PDP is **a buy page first, an editorial page second**. The user is on this page to decide whether to add to bag. Everything below the fold has to support that decision; everything above the fold has to enable it without scrolling.

Default to this format when the ad is price-anchored, the audience is warm/retargeting, or the user explicitly asks for a "revised PDP."

## Required structure (in order)

1. **Announcement bar** — single line, ink background, bone text. Free shipping threshold, free returns, country of origin. No emoji.
2. **Sticky brand nav** — paper background with backdrop-blur. Wordmark centered. Cart count right.
3. **Breadcrumb** — Shop / [Category] / [Subcategory] / [Product]. Uppercase, 10px, 2px letterspacing.
4. **Main PDP grid** (2 columns: gallery 1fr / buy box 460px fixed):
   - **Gallery**: 4 photos minimum. 2-column subgrid. Mix one tall hero (16/9 spanning both columns) with three 4/5 portraits. Each photo gets a numbered caption (`001 · context · timestamp` format).
   - **Buy box** (sticky, top: 90px):
     a. Edition meta line ("Volume 01 · No. 001 · Beach")
     b. H1 in Tenor Sans, 36–52px
     c. Tagline in serif, italic, 16px (lifted from the ad)
     d. Reviews row: stars + count
     e. Price + strike-through anchor + payment-method note
     f. Colorway selector (round swatches, 40px, with stripe-pattern fill)
     g. Size selector (2-up grid, name in serif + dimensions in caps)
     h. Add to bag (full-width primary, ink background, "+" arrow right)
     i. Secondary buy method (PayPal / Apple Pay if relevant)
     j. Trust strip (2-column: ships in X, free returns)
     k. Quick specs (4 rows: Material / Weight / Made in / [hero benefit])
     l. Accordion: Details / Specifications / Care / Shipping
5. **Detail story section** — single editorial moment. Image left or right, text the other side. One H2, two short paragraphs. No bullet lists. Tied to the ad's primary hook.
6. **Specs strip** — black background. 4 columns. Numbers in Tenor Sans display, labels uppercase 10px. Reinforces the value prop.
7. **Care section** — 4 numbered steps with circular icons (i / ii / iii / iv). Brief instructions.
8. **Reviews** — 3 reviews minimum. Show overall star rating + total count + "would recommend" % at top. Each review: stars, headline, body, name (verified), colorway/size purchased.
9. **FAQ** — 5 questions. Include one unexpected/charming question (e.g. "Sand?"). Plus icon rotates on open.
10. **Pair it with** — 4 cross-sells from the catalog. Use products tagged "cross-sell" in the brand kit catalog view. Same colorway family if possible.
11. **Footer** — 3 columns: provenance / wordmark / utility links.

## Photo treatment

The gallery photos should pull directly from the ad. Three sources:

- **Lifestyle**: full beach/scene shots from the source ad video frames or static.
- **Wordmark/detail**: tight crop on product, typography, or branded element.
- **Fabric/material**: macro shot of the weave, knit, or surface texture.

When the ad doesn't provide enough variety, generate complementary photos using the ad's color palette (sampled from the brief's `visualDirection.palette` field) and the brand kit's "Reference brands" aesthetic.

Captions are required and use the format `[number] · [context] · [time/detail]`. Three numbered photos minimum. Captions sit bottom-left, 9px uppercase, on a paper-colored chip with backdrop-blur.

## Buy box rules

- **The buy box is sticky** on desktop (≥1100px). Position: sticky, top: 90px (clears nav). On mobile, it stacks below the gallery — never sticky on mobile.
- **Add to bag is the only primary CTA above the fold.** No "Quick view," "Save for later," or wishlist buttons.
- **Reviews row above the price.** Stars build trust before sticker shock.
- **Strike-through price is the "elsewhere" anchor**, not a discount. Never use parenthetical discount text. Format: `$58  $95 elsewhere` (small, gray, strikethrough on the right).
- **Colorway names update on click.** State management via React useState, no debouncing needed.
- **First accordion is open by default.** "Details" should be visible without a click.

## Voice in product copy

- H1 is descriptive and lowercase except for product name. ("The Offline beach towel.")
- Tagline is the literal headline from the ad, in serif italic. Don't paraphrase.
- Description body is 2 sentences. The first establishes material/origin. The second establishes scale/use.
- Spec values use serif (Tenor Sans), spec labels use sans uppercase 10px.

Copy samples that work:
- "Long-staple Turkish cotton woven loose at 700 GSM in our Portugal factory."
- "Heavier than a resort towel. Wider than a beach blanket."
- "First few washes will soften the hand and bloom the cotton; this is intentional."

Copy patterns to avoid:
- ❌ "Our luxurious 700 GSM towels offer..."
- ❌ "Perfect for the beach!"
- ❌ "Limited time only — buy now"

## Reviews module specifics

Use real-sounding reviews, not testimonials. Each review needs:
- Stars (always 5 in the showcase reviews)
- Headline in Tenor Sans, 18px, sentence case
- Body 2–4 sentences
- Reviewer first name + last initial, "Verified"
- Colorway and size purchased

Pull review titles from these patterns:
- "Worth twice the price."
- "Better than my hotel's."
- "[Object] is the [object]." (e.g., "The towel is the outfit.")
- "Bought a second."

Avoid: "Love it!", "Highly recommend!", "5 stars!"

## FAQ rules

5 questions. The structure:

1. The size/scale concern ("Is it actually big enough to lay on?")
2. The durability concern ("Will the print fade?")
3. The provenance/value concern ("How does it compare to luxury resort towels?")
4. The return policy ("Can I return it after using it?")
5. The unexpected, brand-personality question ("Sand?" / "Sun?" / "Salt water?")

Q in Tenor Sans 18px, A in Inter 14px. Plus icon rotates 45° on open. First answer open by default.

## Cross-sells ("Pair it with")

4 products. Each card: photo + name + colorway + price. Same aesthetic treatment — striped towel preview shape on a tonal background.

Pull from `brand-kit.catalog.savedViews.crossSells`. If the current product is in that list, exclude it. If fewer than 4 are available, fall back to "high-LTV" view.

## What success looks like

A revised PDP is succeeding when:
- Add-to-bag CVR is +10% above the standard PDP control after 14 days.
- Avg order value is flat or up (cross-sells work, no cannibalization).
- Returns rate is flat or down (better expectations set on size/material).

If after 14 days the page is below 1.4% CVR, mark it stale on the dashboard and prompt a remix.
