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
      <div className="mx-auto max-w-5xl bg-ink px-8 py-16 text-center text-bone md:px-16">
        <h2 className="lp-display mb-4 text-3xl md:text-5xl">{heading}</h2>
        {subhead && <p className="mx-auto mb-10 max-w-xl text-base opacity-80">{subhead}</p>}
        {items.length > 0 && (
          <div className="mb-10 flex flex-wrap justify-center gap-6">
            {items.map((p) => (
              <div key={p.id} className="w-32">
                <div className="aspect-square mb-3 overflow-hidden bg-white/10">
                  <img src={p.imageUrl} alt={p.title} className="h-full w-full object-cover" />
                </div>
                <p className="lp-display text-xs leading-snug opacity-90">{p.title}</p>
              </div>
            ))}
          </div>
        )}
        <p className="lp-edition mb-8">
          Bundle ${total}
          {savings > 0 && <span className="ml-3 opacity-60">${compareTotal} elsewhere</span>}
        </p>
        <a
          href="#"
          className="inline-block bg-bone px-8 py-3.5 text-[12px] font-normal tracking-[0.18em] uppercase text-ink"
        >
          {ctaLabel}
        </a>
      </div>
    </section>
  );
}
