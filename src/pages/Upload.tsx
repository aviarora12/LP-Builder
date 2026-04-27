import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { recentAds, briefsByAdId } from '../data/briefs';

// Launchpad upload. Drop an ad / paste a Meta URL / pick a recent.
// Anything triggers the brief flow: navigate to /brief/<id>.
// Mocked — uploads pick the first brief; recent ads route to their own brief.
export function Upload() {
  const navigate = useNavigate();
  const [dragOver, setDragOver] = useState(false);
  const [url, setUrl] = useState('');
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function startBrief(adId: string) {
    const brief = briefsByAdId.get(adId);
    if (!brief) return;
    setBusy(true);
    // Simulate "Claude reads the ad" beat.
    setTimeout(() => navigate(`/brief/${brief.id}`), 650);
  }

  function fakeUploadAndStart() {
    // Ad upload → mocked: pick the editorial brief as the demo path.
    startBrief('ad_capri_warmtone');
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-ink/10">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-6 py-5 md:px-12">
          <span className="lp-wordmark text-base">Italic</span>
          <span className="lp-edition text-ink/60">Launchpad · v0.1</span>
          <Link to="/gallery" className="lp-edition">
            Gallery
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-screen-xl px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="lp-edition mb-5">Step 01 · Drop an ad</p>
          <h1 className="lp-display mb-5 text-4xl leading-tight md:text-6xl">
            Ad in. <em>Page out.</em>
          </h1>
          <p className="lp-muted mx-auto max-w-xl text-base leading-relaxed md:text-lg">
            Drop a creative — image, video, or Meta Ad Library URL. Launchpad reads the
            hook, recommends a format, drafts a brief. You approve, then iterate in chat.
          </p>
        </div>

        {/* Drop zone */}
        <div
          onDragEnter={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            fakeUploadAndStart();
          }}
          onClick={() => inputRef.current?.click()}
          className={`mx-auto mt-12 flex max-w-3xl cursor-pointer flex-col items-center justify-center border border-dashed px-8 py-20 text-center transition ${
            dragOver ? 'border-ink bg-bone' : 'border-ink/30 bg-bone/40'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            className="hidden"
            accept="image/*,video/*"
            onChange={() => fakeUploadAndStart()}
          />
          <p className="lp-display text-2xl md:text-3xl">
            {busy ? <em>Reading the ad…</em> : 'Drop a creative here.'}
          </p>
          <p className="lp-muted mt-3 text-sm">
            JPG, PNG, MP4, MOV · up to 200MB · or click to browse
          </p>
        </div>

        {/* Or — Meta URL */}
        <div className="mx-auto mt-6 flex max-w-3xl items-center gap-3">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Or paste a Meta Ad Library URL"
            className="flex-1 border border-ink/20 bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
          />
          <button
            disabled={busy}
            onClick={() => fakeUploadAndStart()}
            className="lp-cta disabled:opacity-50"
          >
            Read it
          </button>
        </div>

        {/* Recent ads */}
        <section className="mt-20">
          <div className="mx-auto mb-8 flex max-w-5xl items-baseline justify-between">
            <h2 className="lp-display text-2xl md:text-3xl">Recent ads.</h2>
            <p className="lp-edition text-ink/60">Click to open the brief</p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {recentAds.map((ad) => (
              <button
                key={ad.id}
                onClick={() => startBrief(ad.id)}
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
                <div className="mt-3">
                  <p className="lp-display text-base leading-tight">{ad.headline}</p>
                  <p className="lp-muted mt-1 text-xs">
                    {ad.fileName} · {ad.uploadedAt}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t border-ink/10 px-6 py-6 md:px-12">
        <div className="lp-muted mx-auto flex max-w-screen-2xl items-center justify-between text-xs">
          <span>Launchpad · Italic-only · v1</span>
          <span>Brief → page → Hydrogen export</span>
        </div>
      </footer>
    </div>
  );
}
