import type { CollectionPageSpec } from '../lib/types';
import { themeToCss } from '../lib/theme';
import { italicBrand } from '../data/brand';
import { getProducts } from '../data/products';
import { SiteChrome } from '../components/SiteChrome';
import { ProductCard } from '../components/sections/ProductGrid';
import { SectionRenderer } from '../components/sections/SectionRenderer';
import { Headline } from '../components/Headline';

export function CollectionPageView({ spec }: { spec: CollectionPageSpec }) {
  const products = getProducts(spec.productHandles);
  const { eyebrow, headline, subhead, imageUrl } = spec.hero;

  return (
    <div className="lp-surface" style={themeToCss(spec.theme)}>
      <SiteChrome brand={italicBrand}>
        {/* Editorial-style hero */}
        <section className="px-6 pt-16 pb-20 md:px-12 md:pt-24">
          <div className="grid items-end gap-12 md:grid-cols-[1fr_1.2fr]">
            <div>
              {eyebrow && <p className="lp-edition mb-5">{eyebrow}</p>}
              <Headline
                text={headline}
                as="h1"
                className="lp-display lp-collection-headline mb-6 leading-[0.95]"
              />
              {subhead && (
                <p className="lp-muted max-w-md text-base leading-relaxed md:text-lg">{subhead}</p>
              )}
              <p className="lp-edition mt-8">{products.length} products</p>
            </div>
            {imageUrl && (
              <div className="aspect-[5/4] overflow-hidden">
                <img src={imageUrl} alt="" className="h-full w-full object-cover" />
              </div>
            )}
          </div>
        </section>

        {/* Editorial blocks (pull-quotes, frames, etc.) come BEFORE the wall */}
        {spec.sections?.map((section) => (
          <SectionRenderer key={section.id} section={section} />
        ))}

        {/* Filter bar */}
        <div
          className="border-y px-6 py-4 md:px-12"
          style={{ borderColor: 'color-mix(in oklab, var(--lp-color-fg) 12%, transparent)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] tracking-edition uppercase">
            <div className="flex gap-6">
              <button>All</button>
              <button className="lp-muted">Tops</button>
              <button className="lp-muted">Bottoms</button>
              <button className="lp-muted">Accessories</button>
            </div>
            <div className="lp-muted">Sort: featured</div>
          </div>
        </div>

        {/* Product wall */}
        <section className="px-6 py-16 md:px-12">
          <div className="grid gap-x-6 gap-y-14 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </SiteChrome>
    </div>
  );
}
