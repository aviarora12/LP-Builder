import type { BundleCTASection, Product } from '../../lib/types';

interface Props {
  section: BundleCTASection;
  products: Map<string, Product>;
}

export function BundleCTA({ section, products }: Props) {
  const { heading, subhead, ctaLabel, productHandles } = section.props;
  const items = productHandles.map((h) => products.get(h)).filter((p): p is Product => Boolean(p));
  const total = items.reduce((sum, p) => sum + p.price, 0);

  return (
    <section className="px-6 py-20 md:px-12">
      <div
        className="mx-auto max-w-5xl rounded-lg p-12 text-center"
        style={{ background: 'var(--lp-color-primary, #1a1a1a)', color: 'var(--lp-color-bg, #fff)' }}
      >
        <h2 className="mb-3 text-4xl font-semibold">{heading}</h2>
        {subhead && <p className="mb-8 text-lg opacity-80">{subhead}</p>}
        {items.length > 0 && (
          <div className="mb-8 flex flex-wrap justify-center gap-4">
            {items.map((p) => (
              <div key={p.id} className="w-32">
                <div className="aspect-square mb-2 overflow-hidden rounded-md bg-white/10">
                  <img src={p.imageUrl} alt={p.title} className="h-full w-full object-cover" />
                </div>
                <p className="text-xs opacity-80">{p.title}</p>
              </div>
            ))}
          </div>
        )}
        <p className="mb-6 text-sm uppercase tracking-widest opacity-80">Bundle: ${total}</p>
        <a
          href="#"
          className="inline-block px-8 py-3 text-sm font-medium uppercase tracking-wider"
          style={{ background: 'var(--lp-color-bg, #fff)', color: 'var(--lp-color-primary, #1a1a1a)' }}
        >
          {ctaLabel}
        </a>
      </div>
    </section>
  );
}
