import type { Brief } from '../../data/briefs';

// Push-to-Hydrogen confirm. Shows the Slack message that would post to #tech
// per /docs/skills/qa-handoff.md, plus the PR/branch metadata.
export function PushModal({
  brief,
  onCancel,
  onConfirm,
}: {
  brief: Brief;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const pageName = brief.spec.meta.title;
  const slug = brief.spec.meta.slug;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl border border-ink/15 bg-paper shadow-2xl">
        <header className="flex items-center justify-between border-b border-ink/10 px-6 py-4">
          <div>
            <p className="lp-edition text-ink/70">Push to Hydrogen</p>
            <p className="lp-display text-lg">{pageName}</p>
          </div>
          <button onClick={onCancel} className="lp-edition text-ink/60">
            Cancel
          </button>
        </header>

        <div className="space-y-6 px-6 py-6">
          {/* PR meta */}
          <dl className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
            <Row label="Branch" value={`launchpad/${slug}-${brief.id.slice(-6)}`} />
            <Row label="PR title" value={`Launchpad: ${pageName} (${brief.surfaceLabel})`} />
            <Row label="Reviewers" value="@alberto · @avi" />
            <Row label="Brief" value={brief.id} />
          </dl>

          {/* Slack preview */}
          <div className="border border-ink/15 bg-bone p-5">
            <p className="lp-edition mb-3 text-ink/70">#tech · Slack preview</p>
            <p className="lp-display mb-3 text-base">🚀 Launchpad page ready for QA</p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <Row label="Page" value={pageName} dense />
              <Row label="Type" value={brief.surfaceLabel} dense />
              <Row label="Audience" value={`${brief.read.audience} · ${brief.read.tone[0]}`} dense />
              <Row label="Built from" value={brief.ad.fileName} dense mono />
            </dl>
            <p className="mt-3 text-xs text-ink/70">
              Avi: brand/voice QA  ·  Alberto: technical review
            </p>
          </div>

          <div className="border border-ink/15 bg-paper px-4 py-3 text-xs leading-relaxed">
            <p className="lp-edition mb-1 text-ink/70">— Stub</p>
            <p className="lp-muted">
              The Hydrogen export pipeline is not wired yet. Confirming logs the push event
              and shows the in-app receipt; no PR is opened, no Slack is posted. Everything
              upstream (brief, spec, brand kit, image sourcing) is real.
            </p>
          </div>
        </div>

        <footer className="flex items-center justify-end gap-3 border-t border-ink/10 px-6 py-4">
          <button onClick={onCancel} className="lp-edition px-4 py-2 text-ink/70">
            Cancel
          </button>
          <button onClick={onConfirm} className="lp-cta">
            Simulate push
          </button>
        </footer>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  dense,
  mono,
}: {
  label: string;
  value: string;
  dense?: boolean;
  mono?: boolean;
}) {
  return (
    <div className={dense ? '' : ''}>
      <dt className="lp-edition mb-0.5 text-ink/60">{label}</dt>
      <dd className={mono ? 'font-mono text-xs' : 'text-sm'}>{value}</dd>
    </div>
  );
}
