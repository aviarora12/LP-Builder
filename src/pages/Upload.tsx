import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { recentAds, briefsByAdId, type Brief } from '../data/briefs';
import {
  loadBrandKit,
  loadCustomBriefs,
  saveCustomBrief,
  saveImageSource,
  fetchOgImage,
  loadImageSources,
  PAGE_TYPE_LABELS,
  PAGE_TYPE_RATIONALES,
} from '../lib/store';
import type { PageType } from '../lib/types';
import { buildSpec } from '../lib/specGenerator';

const PAGE_TYPES: PageType[] = ['editorial', 'educational', 'convert', 'revised-pdp'];

// Launchpad upload. Three input paths:
//   1. Describe an ad in text + pick a page type → generated brief
//   2. Drop a creative file → mocked brief from sample
//   3. Click a recent ad → its mock brief
//
// Image sourcing: paste an italic.com PDP URL or Instagram post URL. The
// /api/og-image serverless function fetches and extracts the og:image
// without CORS issues.
export function Upload() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  // Describe-an-ad form
  const [description, setDescription] = useState('');
  const [headline, setHeadline] = useState('');
  const [pageType, setPageType] = useState<PageType>('editorial');
  const [audience, setAudience] = useState<'cold' | 'warm' | 'retarget'>('cold');

  // Image sourcing
  const [imageUrl, setImageUrl] = useState('');
  const [resolvedImage, setResolvedImage] = useState<string | null>(null);
  const [resolveError, setResolveError] = useState<string | null>(null);
  const [resolving, setResolving] = useState(false);

  const customBriefs = loadCustomBriefs();
  const savedSources = loadImageSources();

  function startMockBrief(adId: string) {
    const brief = briefsByAdId.get(adId);
    if (!brief) return;
    setBusy(true);
    setTimeout(() => navigate(`/brief/${brief.id}`), 500);
  }

  async function resolveImage() {
    if (!imageUrl.trim()) return;
    setResolving(true);
    setResolveError(null);
    setResolvedImage(null);
    const result = await fetchOgImage(imageUrl.trim());
    setResolving(false);
    if (result.ok && result.image) {
      setResolvedImage(result.image);
      saveImageSource({
        id: `src_${Date.now()}`,
        url: result.image,
        sourceUrl: imageUrl.trim(),
        title: result.title,
        addedAt: new Date().toISOString(),
      });
    } else {
      setResolveError(result.error ?? 'Could not extract image');
    }
  }

  function generateBrief() {
    if (!description.trim()) return;
    const brandKit = loadBrandKit();
    const id = `brf_${Date.now().toString(36)}`;
    const adId = `ad_${Date.now().toString(36)}`;
    const slug = (headline || description.slice(0, 40))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 60) || 'untitled';

    const heroLine = headline.trim() || description.split(/[.!?\n]/)[0].trim() || 'Untitled';

    const spec = buildSpec({
      pageType,
      brandKit,
      description,
      primaryImage: resolvedImage ?? savedSources[0]?.url,
      supplementaryImages: savedSources.slice(0, 3).map((s) => s.url),
      audience,
      meta: {
        title: heroLine,
        slug,
        description: description.slice(0, 160),
      },
    });

    const brief: Brief = {
      id,
      adId,
      status: 'draft',
      ad: {
        id: adId,
        fileName: 'described-ad.txt',
        fileType: 'image',
        thumbnailUrl: resolvedImage ?? savedSources[0]?.url ?? recentAds[0].thumbnailUrl,
        primaryText: description,
        headline: heroLine,
        cta: 'Shop now',
        uploadedAt: 'just now',
      },
      read: {
        hookAngle: pageType === 'editorial' ? 'lifestyle' : pageType === 'convert' ? 'price' : 'functional',
        tone: brandKit.voice.slice(0, 3),
        primaryProduct: '—',
        audience,
        detectedHooks: [heroLine, ...description.split(/[.!?\n]/).map((s) => s.trim()).filter(Boolean).slice(0, 2)],
        rationale: 'Generated from a described ad. Edit any field after approval.',
      },
      pageType,
      pageTypeRationale: PAGE_TYPE_RATIONALES[pageType],
      alternatives: PAGE_TYPES.map((t) => ({
        type: t,
        cvrIfTried:
          t === pageType ? 0.034 : t === 'editorial' ? 0.028 : t === 'convert' ? 0.022 : 0.016,
        recommended: t === pageType,
      })),
      visualDirection: {
        palette: [
          brandKit.theme.colors.bg,
          brandKit.theme.colors.fg,
          brandKit.theme.colors.accent,
          brandKit.theme.colors.muted,
          brandKit.theme.colors.primary,
        ],
        paletteSource: 'Sampled from brand kit',
      },
      hero: {
        eyebrow: `Volume 01 · ${brandKit.brandName}`,
        headline: heroLine,
        subhead: description.slice(0, 120),
        cta: 'Shop now',
      },
      openQuestion: null,
      spec,
      surfaceLabel: pageType === 'revised-pdp' ? 'Revised PDP' : pageType === 'editorial' ? 'Editorial' : 'Editorial',
    };

    saveCustomBrief(brief);
    setBusy(true);
    setTimeout(() => navigate(`/brief/${id}`), 400);
  }

  const canGenerate = description.trim().length > 20 && !busy;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-ink/10">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-6 py-5 md:px-12">
          <span className="lp-wordmark text-base">Italic</span>
          <span className="lp-edition text-ink/60">Launchpad · v0.1</span>
          <nav className="flex items-center gap-5 text-[10px] tracking-edition uppercase">
            <Link to="/brand">Brand kit</Link>
            <Link to="/gallery">Gallery</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-screen-xl px-6 py-12 md:px-12 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="lp-edition mb-5">Step 01 · Brief in</p>
          <h1 className="lp-display mb-5 text-4xl leading-tight md:text-6xl">
            Ad in. <em>Page out.</em>
          </h1>
          <p className="lp-muted mx-auto max-w-xl text-base leading-relaxed md:text-lg">
            Describe the ad, drop a creative, or paste a Meta URL. Pick a page type.
            Launchpad drafts a brief, then you iterate in chat.
          </p>
        </div>

        {/* Describe an ad */}
        <section className="mx-auto mt-12 max-w-3xl">
          <div className="border border-ink/15 bg-bone p-6 md:p-8">
            <p className="lp-edition mb-3 text-ink/70">Describe the ad</p>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., 30s video. Cold beach scene, towel unfurled in slo-mo, copy reads 'made to actually dry.' We're the only Turkish-cotton brand that won't pill."
              rows={4}
              className="w-full border border-ink/20 bg-paper p-3 text-sm leading-relaxed outline-none focus:border-ink"
            />
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="lp-edition mb-1 block text-ink/70">Headline (optional)</span>
                <input
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="Made to actually dry."
                  className="w-full border border-ink/20 bg-paper px-3 py-2 text-sm outline-none focus:border-ink"
                />
              </label>
              <label className="block">
                <span className="lp-edition mb-1 block text-ink/70">Audience</span>
                <select
                  value={audience}
                  onChange={(e) => setAudience(e.target.value as typeof audience)}
                  className="w-full border border-ink/20 bg-paper px-3 py-2 text-sm outline-none focus:border-ink"
                >
                  <option value="cold">Cold (prospecting)</option>
                  <option value="warm">Warm (visited site)</option>
                  <option value="retarget">Retarget (cart abandon / past PDP)</option>
                </select>
              </label>
            </div>

            {/* Page type select */}
            <p className="lp-edition mt-6 mb-3 text-ink/70">Page type</p>
            <div className="grid gap-3 md:grid-cols-2">
              {PAGE_TYPES.map((t) => (
                <button
                  key={t}
                  onClick={() => setPageType(t)}
                  className={`border p-4 text-left transition ${
                    pageType === t ? 'border-ink bg-paper' : 'border-ink/20 hover:border-ink/50'
                  }`}
                >
                  <div className="flex items-baseline justify-between">
                    <p className="lp-display text-base">{PAGE_TYPE_LABELS[t]}</p>
                    {pageType === t && <span className="lp-edition text-ink/60">Selected</span>}
                  </div>
                  <p className="lp-muted mt-1 text-xs leading-relaxed">
                    {PAGE_TYPE_RATIONALES[t]}
                  </p>
                </button>
              ))}
            </div>

            {/* Image source */}
            <p className="lp-edition mt-6 mb-3 text-ink/70">Hero image source</p>
            <div className="flex gap-2">
              <input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Paste italic.com PDP, italic.com/p/<slug>, or instagram.com/p/<id>/"
                className="flex-1 border border-ink/20 bg-paper px-3 py-2 text-sm outline-none focus:border-ink"
              />
              <button
                onClick={resolveImage}
                disabled={resolving || !imageUrl.trim()}
                className="lp-edition border border-ink/30 px-4 py-2 disabled:opacity-50"
              >
                {resolving ? 'Pulling…' : 'Pull image'}
              </button>
            </div>
            {resolveError && (
              <p className="lp-muted mt-2 text-xs">— {resolveError}</p>
            )}
            {resolvedImage && (
              <div className="mt-3 flex items-center gap-3 border border-ink/15 bg-paper p-3">
                <img
                  src={resolvedImage}
                  alt="resolved"
                  className="h-16 w-16 shrink-0 object-cover"
                />
                <div className="flex-1 truncate">
                  <p className="lp-display text-sm truncate">Pulled from {imageUrl}</p>
                  <p className="lp-muted text-xs truncate">{resolvedImage}</p>
                </div>
              </div>
            )}
            {savedSources.length > 0 && !resolvedImage && (
              <div className="mt-3">
                <p className="lp-edition mb-2 text-ink/60">Recently pulled</p>
                <div className="flex gap-2 overflow-x-auto">
                  {savedSources.slice(0, 6).map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setResolvedImage(s.url)}
                      className="h-16 w-16 shrink-0 overflow-hidden border border-ink/15 bg-bone"
                      title={s.title ?? s.sourceUrl}
                    >
                      <img src={s.url} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between">
              <p className="lp-muted text-xs">
                {description.trim().length < 20
                  ? `${description.trim().length}/20 chars before generating`
                  : 'Ready to generate.'}
              </p>
              <button
                onClick={generateBrief}
                disabled={!canGenerate}
                className="lp-cta disabled:opacity-50"
              >
                Generate brief
              </button>
            </div>
          </div>
        </section>

        {/* Custom briefs */}
        {customBriefs.length > 0 && (
          <section className="mx-auto mt-16 max-w-5xl">
            <div className="mb-6 flex items-baseline justify-between">
              <h2 className="lp-display text-2xl md:text-3xl">Your briefs.</h2>
              <p className="lp-edition text-ink/60">{customBriefs.length} saved · this device</p>
            </div>
            <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
              {customBriefs.map((brief) => (
                <Link
                  key={brief.id}
                  to={`/editor/${brief.id}`}
                  className="group block"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-bone">
                    <img
                      src={brief.ad.thumbnailUrl}
                      alt={brief.ad.headline}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="lp-display mt-3 text-base leading-tight">{brief.ad.headline}</p>
                  <p className="lp-muted mt-1 text-xs">
                    {PAGE_TYPE_LABELS[brief.pageType]} · {brief.ad.uploadedAt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Sample ads */}
        <section className="mx-auto mt-20 max-w-5xl">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="lp-display text-2xl md:text-3xl">Sample ads.</h2>
            <p className="lp-edition text-ink/60">Click to open the brief</p>
          </div>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {recentAds.map((ad) => (
              <button
                key={ad.id}
                onClick={() => startMockBrief(ad.id)}
                disabled={busy}
                className="group block text-left disabled:opacity-50"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-bone">
                  <img
                    src={ad.thumbnailUrl}
                    alt={ad.fileName}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  {ad.duration && (
                    <span className="lp-caption absolute bottom-3 left-3 bg-ink/70 px-2 py-1 text-bone backdrop-blur">
                      {ad.duration}
                    </span>
                  )}
                </div>
                <p className="lp-display mt-3 text-base leading-tight">{ad.headline}</p>
                <p className="lp-muted mt-1 text-xs">
                  {ad.fileName} · {ad.uploadedAt}
                </p>
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t border-ink/10 px-6 py-6 md:px-12">
        <div className="lp-muted mx-auto flex max-w-screen-2xl items-center justify-between text-xs">
          <span>Launchpad · v0.1 · Italic-only</span>
          <span>Brief → page → Hydrogen export (stub)</span>
        </div>
      </footer>
    </div>
  );
}
