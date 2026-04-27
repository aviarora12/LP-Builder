---
name: qa-handoff
description: Use when implementing the Slack QA notification flow — the handoff between Launchpad and the tech team. Triggered when working on /packages/exporter/slack-notifier, the GitHub App webhook, or anywhere a "preview link is ready" signal needs to be communicated.
---

# QA handoff — Launchpad → #tech Slack

The QA handoff is the **single most important integration in the system**. Avi pushes pages to Hydrogen; Alberto and the tech team review and merge. The Slack notification is the bridge.

This was Alberto's specific request: "wire it to send a slack in #tech with a final preview link or something for me to QA and approve before it goes live."

## The flow

```
1. User clicks "Push to Hydrogen" in editor
2. Exporter generates components, opens PR against italic-co/storefront
3. Vercel preview deploys from the PR (auto-triggered by GitHub App)
4. Slack notification posts to #tech with preview link
5. Tech team reviews preview + PR, merges or comments
6. On merge, follow-up Slack message confirms shipped
7. Page goes live at italic.com/p/<slug>
```

The Slack message is what unblocks the tech team. Without it, the PR sits unread.

## Slack message format

Post to `#tech` (channel ID `C02MN0V8D0C`). Use the Slack block kit format below.

### Initial "ready for QA" message

```json
{
  "blocks": [
    {
      "type": "header",
      "text": {
        "type": "plain_text",
        "text": "🚀 Launchpad page ready for QA"
      }
    },
    {
      "type": "section",
      "fields": [
        { "type": "mrkdwn", "text": "*Page*\nOFFLINE Beach Towel" },
        { "type": "mrkdwn", "text": "*Type*\nRevised PDP" },
        { "type": "mrkdwn", "text": "*Audience*\nCold · LAL Ultraplush buyers" },
        { "type": "mrkdwn", "text": "*Built from*\n`capri_warmtone_v3.mp4`" }
      ]
    },
    {
      "type": "section",
      "text": {
        "type": "mrkdwn",
        "text": "*Preview*\n<https://storefront-pr-1248.italic-preview.vercel.app|storefront-pr-1248.italic-preview.vercel.app>\n\n*PR*\n<https://github.com/italic-co/storefront/pull/1248|italic-co/storefront#1248>\n\n*Brief*\n<https://launchpad.italic.com/briefs/brf_8f3kx9|brf_8f3kx9 →>"
      }
    },
    {
      "type": "actions",
      "elements": [
        { "type": "button", "text": { "type": "plain_text", "text": "Open preview" }, "url": "..." },
        { "type": "button", "text": { "type": "plain_text", "text": "Open PR" }, "url": "..." },
        { "type": "button", "text": { "type": "plain_text", "text": "Approve & merge" }, "style": "primary", "action_id": "merge_pr" }
      ]
    },
    {
      "type": "context",
      "elements": [
        { "type": "mrkdwn", "text": "Avi: brand/voice QA  ·  Alberto: technical review  ·  Auto-merge after both approve" }
      ]
    }
  ]
}
```

### After merge — confirmation reply (in same thread)

```json
{
  "thread_ts": "<original message ts>",
  "blocks": [
    {
      "type": "section",
      "text": {
        "type": "mrkdwn",
        "text": "✅ *Shipped.*\nLive at <https://italic.com/p/offline-towel|italic.com/p/offline-towel>\nMerged by @alberto at 4:12 PM"
      }
    }
  ]
}
```

### On failure — error reply (same thread)

```json
{
  "thread_ts": "<original message ts>",
  "blocks": [
    {
      "type": "section",
      "text": {
        "type": "mrkdwn",
        "text": ":warning: *Export failed*\nReason: `Asset offline-towel/hero.jpg exceeds 2MB limit`\n<https://launchpad.italic.com/pages/p_xxx|Fix in Launchpad →>"
      }
    }
  ]
}
```

## Action button handling

The "Approve & merge" button triggers a GitHub merge via the Launchpad GitHub App. Requires:

1. The user clicking the button is a member of the `italic-co/tech` GitHub team.
2. CI checks have passed on the PR.
3. At least one human review approval exists on the PR.

If any check fails, respond with an ephemeral message (only visible to the clicker):

> "Couldn't merge: [reason]. Open the PR to handle this manually."

The button changes to "✓ Merging..." while the merge runs (replace using `chat.update`), then updates to "✓ Merged" with a green checkmark on success.

## Tagging strategy

- Always tag `@alberto` (tech lead) as a reviewer.
- Always tag `@avi` for brand QA.
- For high-traffic pages (>10K predicted monthly visits), also tag `@jeremy` (CEO).
- Don't @-mention everyone in #tech. The channel notification is enough; @-mentions feel urgent and these PRs aren't.

## What goes in the message vs the PR description

The Slack message is the **decision-making summary**: 4–6 fields, the preview link, action buttons. Designed to be read in 5 seconds and acted on in 30.

The PR description is the **complete record**: full brief link, files changed, QA checklists, voice patterns used, source ad metadata. Designed to be read once and serve as the audit trail.

If a field appears in both, the Slack version is shorter and the PR version is canonical.

## When NOT to post to Slack

Don't post for:

- **Drafts**: pages still being edited haven't been pushed yet.
- **Re-exports of unchanged content**: if the user clicks "Push" twice without changes, the second push is a no-op.
- **Failed exports caused by transient errors**: retry up to 3 times before notifying. After 3 failures, post the warning.
- **Auto-saves**: every keystroke saves the brief but nothing exports.

The signal-to-noise ratio in `#tech` matters. One Slack ping per page lifecycle (push → ship), at most one error message per failed push.

## Threading

All messages about a single page must thread under the initial "ready for QA" message. This includes:

- Preview rebuild notifications (when chat edits trigger a re-export)
- Merge confirmations
- Errors
- Rollbacks

Don't start new top-level messages for the same page — the thread is the audit trail.

## Mobile considerations

Avi reviews from his phone often. The Slack message must:

- Render correctly in the iOS Slack app (test before shipping).
- Have action buttons that work without a desktop (the merge flow must complete entirely in Slack on mobile).
- Use short field labels (≤12 chars) so the 2-column field layout doesn't wrap awkwardly.
- Preview link must be tappable to a mobile-rendered Vercel preview, not require desktop view.

## Audit log

Every Slack message and button interaction is logged in `/packages/exporter/audit.log`:

```
{
  ts: ISO,
  event: 'slack.posted' | 'slack.button.click' | 'pr.merged' | 'pr.failed',
  pageId: string,
  prId: number,
  user: string,
  detail: Record<string, unknown>,
}
```

This lets us answer questions like "who merged that page" and "how long did it take from push to ship" without spelunking through GitHub and Slack separately.

## What success looks like

The QA handoff is succeeding when:

- Median time from "Push to Hydrogen" to merged PR is under 30 minutes.
- 90%+ of merges happen via the Slack action button (not GitHub web).
- Tech team never has to ask "where's the preview" — the link is always in the Slack message.
- Avi never has to manually message the tech team about a new page.
