import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { BrandKit } from '../lib/types';
import { loadBrandKit, saveBrandKit, resetBrandKit } from '../lib/store';
import { italicBrand } from '../data/brand';

// Editable brand kit. Persists to localStorage so settings carry across
// sessions. Generated pages pull from this kit via the spec's theme.
export function BrandKitView() {
  const navigate = useNavigate();
  const [kit, setKit] = useState<BrandKit>(() => loadBrandKit());
  const [saved, setSaved] = useState(false);

  function patch<K extends keyof BrandKit>(key: K, value: BrandKit[K]) {
    setKit((k) => ({ ...k, [key]: value }));
    setSaved(false);
  }

  function patchTheme<K extends keyof BrandKit['theme']['colors']>(key: K, value: string) {
    setKit((k) => ({
      ...k,
      theme: { ...k.theme, colors: { ...k.theme.colors, [key]: value } },
    }));
    setSaved(false);
  }

  function patchFont(key: 'heading' | 'body', value: string) {
    setKit((k) => ({
      ...k,
      theme: { ...k.theme, fonts: { ...k.theme.fonts, [key]: value } },
    }));
    setSaved(false);
  }

  function save() {
    saveBrandKit(kit);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function reset() {
    resetBrandKit();
    setKit(italicBrand);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-6 px-6 py-3 md:px-10">
          <Link to="/" className="flex items-center gap-2 text-xs">
            <span>←</span>
            <span>Upload</span>
          </Link>
          <div className="flex items-center gap-3 text-xs">
            <span className="lp-edition">Brand kit</span>
            <span className="lp-muted">· persists across sessions</span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={reset} className="lp-edition text-ink/60">
              Reset
            </button>
            <button onClick={save} className="lp-cta">
              {saved ? '✓ Saved' : 'Save'}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12 md:px-10">
        <p className="lp-edition mb-3">Step 00 · Brand kit</p>
        <h1 className="lp-display mb-4 text-4xl leading-tight md:text-5xl">
          Your kit. <em>Your rules.</em>
        </h1>
        <p className="lp-muted mb-12 text-base leading-relaxed md:text-lg">
          Edit once, applies to every generated page. Tokens flow through the spec's theme;
          voice rules are surfaced to the chat editor as guardrails.
        </p>

        <Section title="Identity">
          <Field label="Brand name" value={kit.brandName} onChange={(v) => patch('brandName', v)} />
          <Field
            label="URL"
            value={kit.url ?? ''}
            onChange={(v) => patch('url', v)}
            placeholder="https://italic.com"
          />
          <Field
            label="Wordmark text"
            value={kit.logoText ?? kit.brandName}
            onChange={(v) => patch('logoText', v)}
          />
        </Section>

        <Section title="Voice rules">
          <p className="lp-muted mb-3 text-xs">
            One rule per line. Surfaced to chat as anti-pattern guardrails.
          </p>
          <textarea
            value={kit.voice.join('\n')}
            onChange={(e) => patch('voice', e.target.value.split('\n').filter(Boolean))}
            rows={6}
            className="w-full border border-ink/20 bg-paper p-3 text-sm leading-relaxed outline-none focus:border-ink"
          />
        </Section>

        <Section title="Color tokens">
          <div className="grid gap-4 md:grid-cols-2">
            {(Object.keys(kit.theme.colors) as Array<keyof BrandKit['theme']['colors']>).map(
              (key) => (
                <ColorRow
                  key={key}
                  label={key}
                  value={kit.theme.colors[key]}
                  onChange={(v) => patchTheme(key, v)}
                />
              ),
            )}
          </div>
        </Section>

        <Section title="Fonts">
          <Field
            label="Display / heading"
            value={kit.theme.fonts.heading}
            onChange={(v) => patchFont('heading', v)}
            placeholder='"Tenor Sans", "Instrument Serif", Georgia, serif'
          />
          <Field
            label="Body"
            value={kit.theme.fonts.body}
            onChange={(v) => patchFont('body', v)}
            placeholder='"Inter", system-ui, sans-serif'
          />
        </Section>

        {/* Live preview */}
        <Section title="Live preview">
          <div
            className="border border-ink/15 px-8 py-12 md:px-12 md:py-14"
            style={{
              background: kit.theme.colors.bg,
              color: kit.theme.colors.fg,
              fontFamily: kit.theme.fonts.body,
            }}
          >
            <p
              className="mb-4 text-[10px] uppercase tracking-[0.3em]"
              style={{ color: kit.theme.colors.muted }}
            >
              {kit.brandName} · brand preview
            </p>
            <p
              className="text-3xl leading-tight md:text-5xl"
              style={{ fontFamily: kit.theme.fonts.heading, fontWeight: 400 }}
            >
              same factory. <span style={{ fontStyle: 'italic' }}>half the price.</span>
            </p>
            <p
              className="mt-4 text-base leading-relaxed"
              style={{ color: kit.theme.colors.muted }}
            >
              Long-staple Turkish cotton, woven loose at 700 GSM in our Portugal factory.
            </p>
            <span
              className="mt-6 inline-block px-7 py-3 text-[12px] tracking-[0.18em] uppercase"
              style={{
                background: kit.theme.colors.fg,
                color: kit.theme.colors.bg,
              }}
            >
              Read the file
            </span>
          </div>
        </Section>

        <div className="sticky bottom-0 -mx-6 mt-8 border-t border-ink/10 bg-paper/95 px-6 py-4 backdrop-blur md:-mx-10 md:px-10">
          <div className="flex items-center justify-between">
            <p className="lp-muted text-sm">
              {saved ? 'Saved to this device.' : 'Unsaved changes.'}
            </p>
            <div className="flex gap-3">
              <button onClick={() => navigate('/')} className="lp-edition px-4 py-2 text-ink/70">
                Back
              </button>
              <button onClick={save} className="lp-cta">
                {saved ? '✓ Saved' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10 border-t border-ink/10 pt-8">
      <h2 className="lp-display mb-5 text-xl md:text-2xl">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="lp-edition mb-1 block text-ink/70">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-ink/20 bg-paper px-3 py-2 text-sm outline-none focus:border-ink"
      />
    </label>
  );
}

function ColorRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex items-center gap-3">
      <span
        className="h-10 w-10 shrink-0 border border-ink/15"
        style={{ background: value }}
        aria-hidden
      />
      <div className="flex-1">
        <span className="lp-edition mb-1 block text-ink/70 capitalize">{label}</span>
        <div className="flex gap-2">
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="h-9 w-12 cursor-pointer border border-ink/20 bg-paper p-0.5"
          />
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 border border-ink/20 bg-paper px-3 py-2 text-sm font-mono outline-none focus:border-ink"
          />
        </div>
      </div>
    </label>
  );
}
