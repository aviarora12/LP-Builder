import { Link } from 'react-router-dom';
import { examples } from '../data/examples';

// Launchpad gallery — the four surfaces the agent generates.
// Editorial, collection, revised PDP, email.
export function Gallery() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Header */}
      <header className="border-b border-ink/10">
        <div className="mx-auto max-w-screen-xl px-6 py-14 md:px-12 md:py-20">
          <p className="lp-edition mb-5">Launchpad · Italic</p>
          <h1 className="lp-display mb-5 max-w-3xl text-4xl leading-tight md:text-6xl">
            Ad in. <em>Page out.</em>
          </h1>
          <p className="lp-muted max-w-xl text-base leading-relaxed md:text-lg">
            Upload a creative. Launchpad reads the hook, recommends a format, and ships a
            page. Below: four hand-curated examples — what the brief produces, before chat
            edits, before export.
          </p>
        </div>
      </header>

      {/* Gallery grid */}
      <main className="mx-auto max-w-screen-xl px-6 py-16 md:px-12 md:py-20">
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {examples.map((ex) => (
            <Link key={ex.id} to={`/example/${ex.id}`} className="group block">
              <div className="aspect-[4/3] mb-5 overflow-hidden bg-bone">
                <img
                  src={ex.thumbnailUrl}
                  alt={ex.spec.meta.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="lp-display text-2xl md:text-3xl">{ex.spec.meta.title}</h2>
                <span className="lp-edition shrink-0">{ex.surfaceLabel}</span>
              </div>
              <p className="lp-muted mt-2 text-sm leading-relaxed md:text-base">
                {ex.spec.meta.description}
              </p>
              <p className="mt-4 border-l border-ink/30 pl-4 text-xs leading-relaxed text-ink/60">
                <em>Brief:</em> {ex.promptOrigin}
              </p>
              {ex.pageTypeNote && (
                <p className="lp-muted mt-2 pl-4 text-xs leading-relaxed">— {ex.pageTypeNote}</p>
              )}
            </Link>
          ))}
        </div>
      </main>

      <footer className="mt-16 border-t border-ink/10 px-6 py-8 md:px-12">
        <div className="lp-muted mx-auto flex max-w-screen-xl items-center justify-between text-xs">
          <span>Launchpad · gallery</span>
          <span>Agent harness lands next.</span>
        </div>
      </footer>
    </div>
  );
}
