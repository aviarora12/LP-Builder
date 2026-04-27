import { Link } from 'react-router-dom';
import { examples } from '../data/examples';

// Agent-output gallery. Each card is a hand-curated example of what the
// agent would generate in response to a Slack-style request. Once the
// harness is wired up, this page can render real generations alongside.
export function Gallery() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Header */}
      <header className="border-b border-neutral-200">
        <div className="mx-auto max-w-screen-xl px-6 py-12 md:px-12">
          <p className="mb-3 text-xs tracking-widest uppercase text-neutral-500">
            Italic · Agent output
          </p>
          <h1 className="mb-4 max-w-3xl text-4xl font-normal leading-tight md:text-5xl" style={{ fontFamily: 'Georgia, serif' }}>
            What the merchandising agent generates.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-neutral-600">
            Hand-curated examples of the four surfaces the agent will produce on demand from
            Slack: landing pages, collection pages, product pages, and Klaviyo emails. The
            renderers are the contract — once Shopify and Playbook are wired up, the agent
            writes JSON specs and these components render them unchanged.
          </p>
        </div>
      </header>

      {/* Gallery grid */}
      <main className="mx-auto max-w-screen-xl px-6 py-12 md:px-12">
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {examples.map((ex) => (
            <Link
              key={ex.id}
              to={`/example/${ex.id}`}
              className="group block"
            >
              <div className="aspect-[4/3] mb-5 overflow-hidden bg-neutral-200">
                <img
                  src={ex.thumbnailUrl}
                  alt={ex.spec.meta.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-baseline justify-between">
                <h2 className="text-2xl" style={{ fontFamily: 'Georgia, serif' }}>
                  {ex.spec.meta.title}
                </h2>
                <span className="text-xs tracking-widest uppercase text-neutral-500">
                  {ex.surfaceLabel}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {ex.spec.meta.description}
              </p>
              <p className="mt-4 border-l-2 border-neutral-300 pl-4 text-xs italic leading-relaxed text-neutral-500">
                Prompt origin · {ex.promptOrigin}
              </p>
            </Link>
          ))}
        </div>
      </main>

      <footer className="mt-20 border-t border-neutral-200 px-6 py-8 md:px-12">
        <div className="mx-auto max-w-screen-xl text-xs text-neutral-500">
          Visual showcase. Agent harness + Shopify/Playbook integrations land next.
        </div>
      </footer>
    </div>
  );
}
