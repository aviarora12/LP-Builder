import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { briefsById } from '../data/briefs';
import { loadCustomBriefs } from '../lib/store';
import type { PageSpec } from '../lib/types';
import { LandingPageView } from './LandingPageView';
import { CollectionPageView } from './CollectionPageView';
import { ProductPageView } from './ProductPageView';
import { EmailPreview } from './EmailPreview';
import { ChatPanel, type ChatEvent, type Suggestion } from '../components/launchpad/ChatPanel';
import { PushModal } from '../components/launchpad/PushModal';

const SUGGESTIONS_INITIAL: Suggestion[] = [
  { label: 'Try editorial layout', prompt: 'try editorial layout instead' },
  { label: 'More aggressive copy', prompt: 'make the hero copy more aggressive' },
  { label: 'Match hero to brand', prompt: 'match hero to brand kit' },
  { label: 'Add testimonials', prompt: 'add a testimonials section' },
];

const SUGGESTIONS_MATURE: Suggestion[] = [
  { label: 'Compare to v1', prompt: 'compare to v1' },
  { label: 'Push to Hydrogen', prompt: 'push to hydrogen' },
  { label: 'Show on mobile', prompt: 'show me on mobile' },
  { label: 'Explain this page', prompt: 'explain this page' },
];

// Editor — chat panel + live preview. Mocks the agent loop:
// user types → "edit applier" mutates spec → receipts emitted → preview re-renders.
export function EditorView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const initial = useMemo(() => {
    if (!id) return undefined;
    return briefsById.get(id) ?? loadCustomBriefs().find((b) => b.id === id);
  }, [id]);

  const [spec, setSpec] = useState<PageSpec | undefined>(initial?.spec);
  const [version, setVersion] = useState(1);
  const [events, setEvents] = useState<ChatEvent[]>(() =>
    initial
      ? [
          { type: 'version', version: 1, label: 'initial' },
          {
            type: 'assistant',
            text:
              initial.openQuestion
                ? `Generated. I led with ${initial.read.detectedHooks[0].toLowerCase()} per your answer to the open question. What do you want to push on?`
                : 'Generated. What do you want to push on?',
            ts: nowTs(),
          },
        ]
      : [],
  );
  const [busy, setBusy] = useState(false);
  const [showPush, setShowPush] = useState(false);
  const [pushed, setPushed] = useState(false);

  const matured = events.filter((e) => e.type === 'user').length >= 3;
  const suggestions = matured ? SUGGESTIONS_MATURE : SUGGESTIONS_INITIAL;

  const surface = useMemo(() => {
    if (!spec) return null;
    switch (spec.kind) {
      case 'landing':
        return <LandingPageView spec={spec} />;
      case 'collection':
        return <CollectionPageView spec={spec} />;
      case 'product':
        return <ProductPageView spec={spec} />;
      case 'email':
        return <EmailPreview spec={spec} />;
    }
  }, [spec]);

  if (!initial || !spec) {
    return (
      <div className="min-h-screen bg-paper p-12 text-ink">
        <p className="lp-display text-2xl">Brief not found.</p>
        <Link to="/" className="mt-4 inline-block text-sm underline">
          Back to upload
        </Link>
      </div>
    );
  }

  function applyEdit(prompt: string) {
    setBusy(true);
    setEvents((es) => [...es, { type: 'user', text: prompt, ts: nowTs() }]);

    // Mocked patch + receipts. Pattern-match a few common asks; otherwise
    // just acknowledge and surface a soft generic update.
    const lower = prompt.toLowerCase();
    setTimeout(() => {
      const patches = mockPatch(spec!, lower);
      const nextSpec = patches.spec;
      const newVersion = version + (patches.bumpsVersion ? 1 : 0);

      setSpec(nextSpec);
      if (patches.bumpsVersion) setVersion(newVersion);

      setEvents((es) => {
        const next: ChatEvent[] = [...es];
        for (const r of patches.receipts) {
          next.push({ type: 'receipt', text: r, ts: nowTs() });
        }
        if (patches.bumpsVersion) {
          next.push({ type: 'version', version: newVersion });
        }
        next.push({ type: 'assistant', text: patches.assistant, ts: nowTs() });
        return next;
      });
      setBusy(false);

      if (lower.includes('push to hydrogen')) {
        setShowPush(true);
      }
    }, 700);
  }

  function confirmPush() {
    setShowPush(false);
    setPushed(true);
    setEvents((es) => [
      ...es,
      {
        type: 'receipt',
        text: `Push event logged. Hydrogen export pipeline is a stub in v0.1 — no PR opened, no Slack sent.`,
        ts: nowTs(),
      },
      {
        type: 'assistant',
        text:
          'Stubbed. The page is real and the spec is exportable; wiring the GitHub App + Slack lands in v0.2.',
        ts: nowTs(),
      },
    ]);
  }

  return (
    <div className="flex h-screen flex-col bg-paper">
      {/* Top bar */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-ink/10 bg-paper/95 px-4 py-2.5 backdrop-blur md:px-6">
        <div className="flex items-center gap-3 text-xs">
          <Link to={`/brief/${initial.id}`} className="flex items-center gap-2 text-ink/80">
            <span>←</span>
            <span>Brief</span>
          </Link>
          <span className="lp-muted">/</span>
          <span className="lp-edition">{initial.surfaceLabel}</span>
          <span className="lp-muted">·</span>
          <span className="lp-display">{spec.meta.title}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="lp-edition rounded-full bg-bone px-3 py-1 text-ink/70">
            v{version} · current
          </span>
          <button
            onClick={() => setShowPush(true)}
            disabled={pushed}
            className="lp-cta disabled:opacity-50"
          >
            {pushed ? 'Pushed · awaiting QA' : 'Push to Hydrogen'}
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="flex min-h-0 flex-1">
        {/* Chat */}
        <aside className="hidden w-[360px] shrink-0 border-r border-ink/10 lg:block">
          <ChatPanel
            events={events}
            suggestions={suggestions}
            onSubmit={applyEdit}
            busy={busy}
          />
        </aside>

        {/* Preview */}
        <main className="min-w-0 flex-1 overflow-y-auto bg-bone">
          <div className="mx-auto" style={{ maxWidth: 1280 }}>
            <div className="my-4 px-4 md:px-6">
              <p className="lp-edition text-ink/60">Live preview</p>
            </div>
            <div className="bg-paper shadow-sm">{surface}</div>
          </div>
        </main>
      </div>

      {/* Mobile chat drawer fallback — simple stack on small screens */}
      <div className="border-t border-ink/10 lg:hidden">
        <details>
          <summary className="cursor-pointer px-4 py-3 lp-edition">Open chat</summary>
          <div className="h-[60vh]">
            <ChatPanel
              events={events}
              suggestions={suggestions}
              onSubmit={applyEdit}
              busy={busy}
            />
          </div>
        </details>
      </div>

      {showPush && (
        <PushModal
          brief={initial}
          onCancel={() => setShowPush(false)}
          onConfirm={confirmPush}
        />
      )}

      {pushed && <ToastShipped onDismiss={() => navigate('/')} />}
    </div>
  );
}

function nowTs() {
  const d = new Date();
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
}

// ---------- mock edit applier ----------

function mockPatch(
  spec: PageSpec,
  prompt: string,
): { spec: PageSpec; receipts: string[]; assistant: string; bumpsVersion: boolean } {
  // Hero shorten
  if (prompt.includes('shorter') || prompt.includes('cut')) {
    if (spec.kind === 'landing') {
      const next = structuredClone(spec);
      const hero = next.sections.find((s) => s.type === 'hero');
      if (hero && hero.type === 'hero') {
        hero.props.headline = hero.props.headline.split(' ').slice(0, 4).join(' ');
        return {
          spec: next,
          receipts: [`Updated hero to ${hero.props.headline.split(' ').length} words`],
          assistant: 'Done. Tighter. Want to push it further?',
          bumpsVersion: true,
        };
      }
    }
  }

  if (prompt.includes('aggressive') || prompt.includes('punchier')) {
    if (spec.kind === 'landing') {
      const next = structuredClone(spec);
      const hero = next.sections.find((s) => s.type === 'hero');
      if (hero && hero.type === 'hero') {
        hero.props.headline = 'half the price. *same factory.*';
        return {
          spec: next,
          receipts: ['Swapped hero copy for a price-led variant'],
          assistant: 'Done. Lead is price now. Italic\'s pattern is provenance-first; keep an eye.',
          bumpsVersion: true,
        };
      }
    }
  }

  if (prompt.includes('testimonials')) {
    if (spec.kind === 'landing') {
      // already has one — surface it
      return {
        spec,
        receipts: [],
        assistant: 'There is already a testimonial after the product grid. Want a second one or a reviews block?',
        bumpsVersion: false,
      };
    }
  }

  if (prompt.includes('move') && prompt.includes('stat')) {
    if (spec.kind === 'landing') {
      const next = structuredClone(spec);
      const idx = next.sections.findIndex((s) => s.type === 'specsStrip');
      if (idx > 1) {
        const [item] = next.sections.splice(idx, 1);
        next.sections.splice(idx - 2, 0, item);
        return {
          spec: next,
          receipts: ['Moved specs strip above the second editorial block'],
          assistant: 'Done.',
          bumpsVersion: true,
        };
      }
    }
  }

  if (prompt.includes('editorial layout')) {
    return {
      spec,
      receipts: [],
      assistant:
        'This page is already editorial. To switch surface kinds (landing → PDP), open a new brief.',
      bumpsVersion: false,
    };
  }

  if (prompt.includes('match hero to brand')) {
    return {
      spec,
      receipts: ['Re-checked hero against brand kit · no anti-patterns flagged'],
      assistant: 'Hero passes. Tenor Sans, sentence case, italic on two words.',
      bumpsVersion: false,
    };
  }

  if (prompt.includes('compare to v1')) {
    return {
      spec,
      receipts: [],
      assistant: 'Diff view lands in v0.2 — tracking it on the roadmap.',
      bumpsVersion: false,
    };
  }

  if (prompt.includes('push to hydrogen')) {
    return {
      spec,
      receipts: [],
      assistant: 'Opening the push confirm.',
      bumpsVersion: false,
    };
  }

  if (prompt.includes('mobile')) {
    return {
      spec,
      receipts: [],
      assistant: 'Mobile preview opens in a new tab once we wire viewport switching — for now, resize the panel.',
      bumpsVersion: false,
    };
  }

  if (prompt.includes('explain')) {
    return {
      spec,
      receipts: [],
      assistant:
        'Editorial structure: hero (no CTA, mood) → editorial 1 → pull quote → frame strip → editorial 2 → specs → shop module → closing. Pattern from Monday Swimwear and Hill House.',
      bumpsVersion: false,
    };
  }

  // Fallback — light no-op acknowledgment
  return {
    spec,
    receipts: [],
    assistant:
      'Got it. I did not change anything yet — give me a more specific edit, or pick a chip below.',
    bumpsVersion: false,
  };
}

function ToastShipped({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 border border-ink bg-ink px-5 py-3 text-bone shadow-xl">
      <div className="flex items-center gap-4 text-sm">
        <span>✓ Push event logged. Hydrogen export is a stub in v0.1.</span>
        <button onClick={onDismiss} className="lp-edition underline">
          New page
        </button>
      </div>
    </div>
  );
}
