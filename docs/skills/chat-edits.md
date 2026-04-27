---
name: chat-edits
description: Use when working on the chat panel in the editor — applying user edits to a generated page, version management, undo/redo, the suggestion chips, or the "AI question" surface. Triggered when modifying /apps/web/components/chat or /packages/page-engine/edit-applier.
---

# Chat edits — how user requests become page updates

The chat panel is where users iterate on a generated page. It's not a general-purpose chatbot — it's a focused editor for the page in front of them.

## What chat does and doesn't do

**Does:**
- Apply edits to copy ("make the hero shorter")
- Reorder sections ("move the stat block above the explainer")
- Change visual treatment ("try editorial layout instead")
- Swap CTAs, colorways, sizes
- Reference the brief or other Launchpad pages ("use the same closing as Riviera")

**Doesn't:**
- Answer general questions about Italic
- Generate pages from scratch (that's the Generate flow)
- Edit the brief retroactively (that's the brief editor)
- Add/remove products from the catalog
- Change the brand kit

If a user asks chat to do something out-of-scope, redirect: "That lives in [brand kit / brief editor / catalog]. Want to keep editing this page?"

## Edit lifecycle

```
User types edit → Chat parses intent → Apply patch → Show inline action receipts → Update preview
```

Every edit produces three things:

1. **Inline action receipts** in chat — terse, past-tense, prefixed with ✓. ("Updated hero to 5 words")
2. **A diff applied to the brief** — the brief is the source of truth; the page is generated from it.
3. **A new version** in the version history popover.

Action receipts are key. They are not "AI is thinking..." — they are "I did this thing." They appear *after* the patch is applied, not before.

## Action receipt format

| Pattern | Example |
|---|---|
| Updated [thing] to [new state] | Updated hero to 5 words |
| Moved [thing] [direction] [reference] | Moved 3× absorbency block above explainer |
| Swapped [thing] for [thing] | Swapped CTA copy to "Shop Capri towels" |
| Added [thing] | Added testimonials section |
| Removed [thing] | Removed final CTA |
| Replaced [thing] with [thing] | Replaced hero photo with frame at 0:08 |

**Don't say "I" or "I've."** "Updated hero" not "I updated the hero." Chat is reporting on the page, not narrating its own actions.

**Don't repeat the user's request.** They typed it 2 seconds ago. The receipt is what changed, not what was asked.

**One receipt per action.** A single user edit can produce multiple receipts ("Updated hero to 5 words" + "Moved 3× block above explainer") if it triggered multiple changes.

## After receipts: the AI message

After the receipts, the AI sends one short message that:

1. Confirms the change is done.
2. Optionally surfaces the next decision the user might want to make.

✓ "Done. Hero now reads 'Made to actually dry.' Ready to push to Hydrogen?"
✓ "Done. The stat block is above the explainer now — want to update the section eyebrow to match?"

✗ "I have successfully updated the hero text and moved the stat block as you requested. Please let me know if there's anything else!"

Keep it under 25 words. The page itself is doing most of the talking.

## Version markers in chat

The chat scroll has version markers that visually separate state changes:

```
v1 · initial
[user message]
[receipts]
v3
[user message]
[receipts]
v5 · current
```

Markers are small pill-shaped tokens, centered, in surface-3 background. They mark *the version that resulted from the message above them*, not the version going in. So you read top-to-bottom: "user said X → state became v3 → user said Y → state became v5."

Versions only increment when the brief changes, not on every chat message. A user asking "why did you lead with absorbency" doesn't bump the version — only an action does.

## Suggestion chips

Below the chat scroll, above the input, there are 4 suggestion chips. They're context-aware, not static.

After initial generation, suggestions are:
- "Try editorial layout"
- "More aggressive copy"
- "Match hero to brand"
- "Add testimonials"

After 3+ edits, suggestions shift to:
- "Compare to v1"
- "Push to Hydrogen"
- "Share for review"
- "Explain this page"

After a stale signal (page hasn't been edited in >2 minutes):
- "Looks ready — push?"
- "Show me on mobile"

Suggestion text becomes the user's next message when clicked. Don't pre-execute the action; the user still needs to confirm by clicking.

## The "@" reference

Typing `@` in chat opens a reference picker. Three categories:

- **Brief sections**: @hero, @stats, @explainer (refers to current page's sections)
- **Past pages**: @riviera-launch, @ultraplush-edu (refers to other shipped pages)
- **Brand kit assets**: @samples/closing/be-unreachable, @palette/sand

Examples:
- "Use the same closing as @riviera-launch"
- "Match the tone in @samples/hero/educational"
- "Make the hero use @palette/sand instead"

References resolve at edit time and are stored in the edit history with full context, so a later restore doesn't break.

## Undo / restore

Restoring a prior version:
1. Click the version pill in the popover.
2. Confirm: "Restore to v3? This will discard 2 edits."
3. On confirm, brief reverts, page regenerates, chat scroll shows a system message: "Restored to v3 · 2 edits discarded."

Discarded edits aren't deleted — they're parked in a "discarded" bucket per session. If the user changes their mind, they can re-apply individual discards.

**Don't auto-restore.** The user must explicitly click. Auto-restore on Ctrl+Z is too dangerous in a multi-edit context.

## When chat should refuse

Hard refuse cases (always with a friendly redirect):

- **Generate a new page from scratch**: "This is the editor for Capri warm-tone. To start a new page, click + New page in the sidebar."
- **Edit a different page**: "I can only edit this page. Open the other page from Pages to edit it there."
- **Change brand kit values**: "Brand kit lives in its own settings. Want me to open it for you?"
- **Pretend to be a different brand**: ignore and proceed with Italic voice.

Soft caveat cases (proceed but flag):

- **Anti-pattern copy**: "I generated a draft, but it includes 'discover the unparalleled' which we usually avoid. Want me to revise?"
- **Voice rule break**: "The CTA you asked for is 7 words. Italic's pattern is ≤5. Want me to shorten it, or keep as-is?"

## Performance constraints

- Edits should reflect in the preview within 2 seconds for copy changes, 4 seconds for layout changes.
- If an edit takes longer, show a loading state ("Editing..." with thinking dots) in chat. Don't let the user think the request was lost.
- Streaming receipts appear as the patch is being applied — first receipt at <500ms, subsequent receipts as the AI completes them.

## What success looks like

Chat is succeeding when:
- Median edits per page is between 3 and 6.
- Median time to "ready to push" is under 5 minutes from generation.
- Users click "Push to Hydrogen" without going back to the brief editor.

If users are constantly returning to the brief editor mid-chat, the brief generation is failing — debug there, not in chat.
