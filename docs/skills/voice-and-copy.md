---
name: voice-and-copy
description: Use whenever generating or editing user-facing copy for any Launchpad output — headlines, body, CTAs, product descriptions, reviews, FAQs, error messages. This skill encodes Italic's voice through hard rules and approved sample patterns. Read this in addition to the page-type skill (pdp-page, editorial-page, etc.) when writing copy.
---

# Italic voice — hard rules and approved samples

Italic's voice is **factory-direct, lifestyle-first, quietly confident**. We sell the experience of better materials. The prices argue themselves. We don't beg, urge, or punctuate with exclamation marks.

The AI pattern-matches voice better from samples than from rules, but rules catch what samples miss. Use both.

## Hard rules (never break these)

| | Rule |
|---|---|
| ✗ | No exclamation points. Anywhere. Ever. |
| ✗ | No ALL CAPS for urgency or emphasis. (Wordmarks like "OFFLINE" and "ITALIC" are exceptions; they use letterspacing, not capitalization, to do the work.) |
| ✗ | No parenthetical discounts ("(Plus, 30% off)"). |
| ✗ | No emoji in headlines, body, buttons, or accordion labels. |
| ✗ | Don't lead with the word "luxury." Show, don't claim. |
| ✗ | No CTAs longer than 5 words. "Shop Offline · $58" is good. "Discover the OFFLINE beach towel collection now" is not. |
| ✗ | Don't use the words "premium," "elevated," "curated," "exquisite," "indulge," or "treat yourself." They have been ruined by other brands. |
| ✓ | Italic emphasis on 1–2 words per headline only. Never the whole line. |
| ✓ | Sentence case for headlines, body, and CTAs. Title Case is forbidden except in proper nouns. |
| ✓ | Period-heavy rhythm. Fragments are fine. Cuts where you'd use a comma. |
| ✓ | The price gap is an anchor, not a discount. Format as "$58 / $95 elsewhere" with strike-through, not "Save 39%." |

## Approved sample library

These are real samples that have shipped or been pre-approved. Use them as patterns. When you can't find a pattern that fits, write the new copy and tag it for review (see `chat-edits.md`).

### Hero headlines

**Educational hero** (functional benefit lead):
- "Made to *actually* dry."
- "The towel that stays where you put it."
- "Sold on softness. *Built for dry.*"

**Editorial hero** (mood / posture lead):
- "The beach towel that *says it for you.*"
- "A polite *do not disturb* the size of a beach blanket."
- "*Be* unreachable. Bring the towel."
- "Riviera, *at last.*"

**PDP hero** (product-name forward):
- "The Offline beach towel."
- "Capri, in warm tone."
- "Estelle linen — sand."

**Convert hero** (price / value lead):
- "From $38. *No middlemen.*"
- "Same Portuguese mill. *Half the price.*"

### Body copy patterns

**Material / origin** (always 1 sentence, comma-separated clauses):
- "Long-staple Turkish cotton, woven loose at 700 GSM in our Portugal factory."
- "100% Mongolian cashmere, knit at our family-run mill in Inner Mongolia."
- "Belgian linen, oeko-tex certified, washed soft and ready to live in."

**Use case** (always 2 sentences, second one harder):
- "Wide enough that two people fit and one person sprawls. Heavy enough to stay where you put it."
- "Sit on it. Sleep on it. Pack it damp without regret."
- "A towel you can hand back."

**Value framing** (anchor, not discount):
- "$58. $95 elsewhere."
- "We work with the same Portuguese mill that supplies several luxury hotel brands. We sold direct."
- "No wholesale markup. No retail markup. Same cotton."

### CTAs

Patterns that work:
- "Shop Offline · $58"
- "Add to bag"
- "Read the file"
- "View details"

Patterns to avoid:
- ❌ "Buy now"
- ❌ "Discover more"
- ❌ "Get yours today"
- ❌ "Click here"
- ❌ "Learn more →" (the arrow is fine; the phrase isn't)

### Pull quotes

Used in editorial pages and quote moments. One sentence. Memorable.

- "A towel large enough to feel like you'd made a decision."
- "Lay it down once. The conversation ends."
- "The phone goes face-down. The towel does the talking. The day gets longer."
- "Soft fibers trap moisture. Loose weaves release it."

### Closing CTAs

Final-section copy for editorial pages.

- "Be unreachable."
- "Try one. *You'll know.*"
- "The slowness of summer takes a little longer."

### Reviews (when generating sample reviews)

Real-sounding patterns:
- "Worth twice the price."
- "Better than my hotel's."
- "Bought a second after the first trip."
- "[Object] is the [object]." ("The towel is the outfit.")

Body copy in reviews uses real proper nouns ("Sayulita," "Lisbon," "Sun Valley") and concrete numbers ("four cycles in," "after 30 days," "$140"). Never use "amazing," "love," "obsessed."

### FAQ answers

Direct, slightly dry, sometimes self-aware. Always answer the question; resist the urge to upsell.

✓ "Shake it out. The looser weave releases sand more easily than tighter loop towels. A good snap clears most of it; what's left rinses out in the wash."

✗ "We're so glad you asked! Our amazing weave technology means sand simply falls right out — perfect for your next beach adventure!"

## Voice samples by context

When generating new copy for a context not represented above, find the closest match and pattern-match. The catalog of samples lives in `/packages/brand-kit/voice-samples.json` and is structured by:

```
{
  context: "hero" | "subhead" | "section-h2" | "body" | "pull-quote" | "cta" | "review-title" | "review-body" | "faq-q" | "faq-a" | "closing"
  pageType: "educational" | "editorial" | "pdp" | "convert"
  product: "towel" | "bedding" | "robe" | "candle" | "throw"  | null
  text: string
  italics: number[]   // word indices to italicize (1-2 per headline)
  shippedOn: ISO date | null
  cvr: number | null  // performance data when available
}
```

When pulling samples, prefer:
1. Same context + same pageType + same product (best match)
2. Same context + same pageType + any product
3. Same context + any pageType + same product
4. Same context + any pageType + any product (fallback)

Always include `shippedOn` and `cvr` fields when filtering — recent + high-CVR samples should be weighted higher.

## When the AI must improvise

If no sample fits and a new line must be generated:

1. Write the line. Aim for the patterns above.
2. Self-check against the hard rules. Strip exclamation points, italics overreach, and forbidden words.
3. Cut by 30%. Then again.
4. Surface the new line in the chat panel as `[new copy — needs approval]` with the original prompt that generated it. Avi reviews and approves; approved lines get added to the sample library automatically.

The goal is for the sample library to grow over time so improvisation becomes rare. After 6 months, 90%+ of copy should be pattern-matched, not generated from scratch.

## Anti-patterns the AI commonly produces

These are mistakes Claude makes when given a generic "write product copy" prompt. Catch them in self-review.

- "Discover the unparalleled..." — generic luxury opener.
- "Crafted with care..." — meaningless.
- "Where comfort meets style..." — every DTC brand.
- "Designed for the modern [woman/man/family]..." — pandering and dated.
- "Indulge in..." — forbidden word.
- "Elevate your..." — forbidden word.
- "Experience the difference..." — generic.
- Three-adjective stacks: "soft, durable, beautiful." — pick one.
- Beginning a sentence with "Whether you're..." — never works.

If any of these appear in generated copy, the page fails QA and gets sent back to chat with `[anti-pattern caught: <line>]`.
