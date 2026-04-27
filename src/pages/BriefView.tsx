import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { briefsById } from '../data/briefs';
import type { PageType } from '../lib/types';
import { Headline } from '../components/Headline';
import { loadBrandKit, loadCustomBriefs, saveCustomBrief, PAGE_TYPE_LABELS } from '../lib/store';
import { buildSpec } from '../lib/specGenerator';

// Brief approval screen. Shows the AI's read of the ad, page-type
// recommendation with alternatives + CVR predictions, the open question,
// and a hero copy preview. Approve → /editor/<id>.
export function BriefView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Look up in mock briefs first, then in user-saved custom briefs.
  const initial = useMemo(() => {
    if (!id) return undefined;
    return briefsById.get(id) ?? loadCustomBriefs().find((b) => b.id === id);
  }, [id]);

  const [pageType, setPageType] = useState<PageType | undefined>(initial?.pageType);
  const [questionChoice, setQuestionChoice] = useState<number>(
    initial?.openQuestion?.defaultIndex ?? 0,
  );
  const [generating, setGenerating] = useState(false);

  if (!initial) {
    return (
      <div className="min-h-screen bg-paper p-12 text-ink">
        <p className="lp-display text-2xl">Brief not found.</p>
        <Link to="/" className="mt-4 inline-block text-sm underline">
          Back to upload
        </Link>
      </div>
    );
  }

  const brief = initial;

  function approve() {
    setGenerating(true);
    // If the user changed page type, regenerate the spec with the new type
    // and persist the updated brief.
    if (pageType && pageType !== brief.pageType) {
      const brandKit = loadBrandKit();
      const newSpec = buildSpec({
        pageType,
        brandKit,
        description: brief.ad.primaryText,
        primaryImage: brief.ad.thumbnailUrl,
        audience: brief.read.audience,
        meta: brief.spec.meta,
      });
      const updated = { ...brief, pageType, spec: newSpec };
      saveCustomBrief(updated);
    }
    setTimeout(() => navigate(`/editor/${brief.id}`), 600);
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-6 px-6 py-3 md:px-10">
          <Link to="/" className="flex items-center gap-2 text-xs">
            <span>←</span>
            <span>Upload</span>
          </Link>
          <div className="flex items-center gap-3 text-xs">
            <span className="lp-edition">Brief</span>
            <span className="lp-display">{brief.id}</span>
            <span className="lp-muted">· draft</span>
          </div>
          <button
            onClick={approve}
            disabled={generating}
            className="lp-cta disabled:opacity-50"
          >
            {generating ? 'Generating…' : 'Approve & generate'}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-screen-2xl px-6 py-10 md:px-10">
        {/* Header — ad meta + brief title */}
        <div className="mb-10 grid gap-8 md:grid-cols-[260px_1fr]">
          <div>
            <div className="aspect-[4/5] overflow-hidden bg-bone">
              <img
                src={brief.ad.thumbnailUrl}
                alt={brief.ad.fileName}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="lp-edition mt-3 text-ink/70">{brief.ad.fileName}</p>
            <p className="lp-muted mt-1 text-xs">
              {brief.ad.fileType} · {brief.ad.duration ?? 'still'} · {brief.ad.uploadedAt}
            </p>
          </div>

          <div>
            <p className="lp-edition mb-3 text-ink/70">Step 02 · Approve the brief</p>
            <h1 className="lp-display mb-4 text-3xl leading-tight md:text-5xl">
              The read.
            </h1>
            <p className="text-base leading-relaxed text-ink/85 md:text-lg">
              <em className="lp-italic">{brief.read.rationale}</em>
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 text-sm">
              <Field label="Hook angle" value={brief.read.hookAngle} />
              <Field label="Audience" value={brief.read.audience} />
              <Field label="Primary product" value={brief.read.primaryProduct} />
              <Field label="Tone" value={brief.read.tone.join(' · ')} />
            </dl>

            <p className="lp-edition mt-8 mb-3 text-ink/70">Detected hooks</p>
            <ul className="space-y-2 text-sm">
              {brief.read.detectedHooks.map((h, i) => (
                <li key={i} className="flex gap-3">
                  <span className="lp-display lp-muted shrink-0">0{i + 1}.</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Page-type recommendation */}
        <section className="mb-12 border-t border-ink/10 pt-10">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="lp-display text-2xl md:text-3xl">Page type.</h2>
            <p className="lp-edition text-ink/60">CVR predictions from past Italic pages</p>
          </div>
          <p className="text-base leading-relaxed text-ink/80">
            <em className="lp-italic">{brief.pageTypeRationale}</em>
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {brief.alternatives.map((alt) => {
              const selected = pageType === alt.type;
              return (
                <button
                  key={alt.type}
                  onClick={() => setPageType(alt.type)}
                  className={`border p-5 text-left transition ${
                    selected
                      ? 'border-ink bg-bone'
                      : 'border-ink/20 hover:border-ink/50'
                  }`}
                >
                  <div className="flex items-baseline justify-between">
                    <p className="lp-display text-lg">{PAGE_TYPE_LABELS[alt.type]}</p>
                    {alt.recommended && (
                      <span className="lp-edition text-ink/60">Recommended</span>
                    )}
                  </div>
                  <p className="lp-display mt-3 text-3xl">
                    {alt.cvrIfTried != null
                      ? `${(alt.cvrIfTried * 100).toFixed(1)}%`
                      : '—'}
                  </p>
                  <p className="lp-muted mt-1 text-xs">
                    {alt.cvrIfTried != null ? 'predicted CVR' : 'not applicable'}
                  </p>
                  {alt.rationale && (
                    <p className="lp-muted mt-3 text-xs leading-relaxed">{alt.rationale}</p>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Hero copy preview */}
        <section className="mb-12 border-t border-ink/10 pt-10">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="lp-display text-2xl md:text-3xl">Hero copy.</h2>
            <button className="lp-edition text-ink/60">Edit</button>
          </div>
          <div className="border border-ink/15 bg-bone px-8 py-12 md:px-16 md:py-16">
            <p className="lp-edition mb-5 text-ink/70">{brief.hero.eyebrow}</p>
            <Headline
              text={brief.hero.headline}
              as="p"
              className="lp-display text-3xl leading-tight md:text-6xl"
            />
            {brief.hero.subhead && (
              <p className="mt-5 text-base text-ink/75">{brief.hero.subhead}</p>
            )}
            {brief.hero.cta && (
              <span className="lp-cta mt-8 inline-block">{brief.hero.cta}</span>
            )}
          </div>
        </section>

        {/* Visual direction */}
        <section className="mb-12 border-t border-ink/10 pt-10">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="lp-display text-2xl md:text-3xl">Visual direction.</h2>
            <p className="lp-edition text-ink/60">{brief.visualDirection.paletteSource}</p>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {brief.visualDirection.palette.map((hex) => (
              <div key={hex}>
                <div
                  className="aspect-square w-full border border-ink/10"
                  style={{ background: hex }}
                />
                <p className="lp-caption mt-2 text-ink/60">{hex}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Open question */}
        {brief.openQuestion && (
          <section className="mb-12 border border-ink/15 bg-bone px-8 py-10 md:px-12">
            <p className="lp-edition mb-3 text-ink/70">— One question</p>
            <p className="lp-display mb-6 text-xl leading-snug md:text-2xl">
              <em>{brief.openQuestion.question}</em>
            </p>
            <div className="space-y-3">
              {brief.openQuestion.options.map((opt, i) => (
                <label key={i} className="flex cursor-pointer items-start gap-3 text-sm">
                  <input
                    type="radio"
                    name="openQ"
                    checked={questionChoice === i}
                    onChange={() => setQuestionChoice(i)}
                    className="mt-1.5 h-3 w-3 accent-ink"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </section>
        )}

        {/* Sticky bottom approve */}
        <div className="sticky bottom-0 -mx-6 mt-12 border-t border-ink/10 bg-paper/95 px-6 py-4 backdrop-blur md:-mx-10 md:px-10">
          <div className="flex items-center justify-between gap-4">
            <p className="lp-muted text-sm">
              You can edit anything in chat after the page generates.
            </p>
            <button
              onClick={approve}
              disabled={generating}
              className="lp-cta disabled:opacity-50"
            >
              {generating ? 'Generating…' : 'Approve & generate page'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="lp-edition mb-1 text-ink/70">{label}</dt>
      <dd className="lp-display capitalize">{value}</dd>
    </div>
  );
}
