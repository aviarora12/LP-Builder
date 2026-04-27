import type { BundleCTASection } from '../../lib/types';
import { getProducts } from '../../data/products';

export function BundleCTA({ section }: { section: BundleCTASection }) {
  const { heading, subhead, ctaLabel, productHandles } = section.props;
  const items = getProducts(productHandles);
  const total = items.reduce((sum, p) => sum + p.price, 0);
  const compareTotal = items.reduce((sum, p) => sum + (p.comparePrice ?? p.price), 0);
  const savings = compareTotal - total;

  return (
    <section className="px-6 py-20 md:px-12">
      <div
        className="mx-auto max-w-5xl px-8 py-16 text-center md:px-16"
        style={{ background: 'var(--lp-color-primary, #1a1a1a)', color: 'var(--lp-color-bg, #f5f1ea)' }}
      >
        <h2 className="lp-display mb-4 text-4xl md:text-5xl">{heading}</h2>
        {subhead && <p className="mx-auto mb-10 max-w-xl text-base opacity-80">{subhead}</p>}
        {items.length > 0 && (
          <div className="mb-10 flex flex-wrap justify-center gap-6">
            {items.map((p) => (
              <div key={p.id} className="w-32">
                <div className="aspect-square mb-3 overflow-hidden bg-white/10">
                  <img src={p.imageUrl} alt={p.title} className="h-full w-full object-cover" />
                </div>
                <p className="text-xs leading-snug opacity-80">{p.title}</p>
              </div>
            ))}
          </div>
        )}
        <p className="mb-8 text-xs tracking-widest uppercase">
          Bundle ${total}
          {savings > 0 && <span className="ml-3 opacity-60">Save ${savings}</span>}
        </p>
        <a
          href="#"
          className="inline-block px-8 py-3.5 text-xs font-medium tracking-widest uppercase"
          style={{ background: 'var(--lp-color-bg, #f5f1ea)', color: 'var(--lp-color-primary, #1a1a1a)' }}
        >
          {ctaLabel}
        </a>
      </div>
    </section>
  );
}
