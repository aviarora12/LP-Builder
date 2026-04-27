import type { CollectionPageSpec } from '../lib/types';
import { themeToCss } from '../lib/theme';
import { italicBrand } from '../data/brand';
import { getProducts } from '../data/products';
import { SiteChrome } from '../components/SiteChrome';
import { ProductCard } from '../components/sections/ProductGrid';
import { SectionRenderer } from '../components/sections/SectionRenderer';

export function CollectionPageView({ spec }: { spec: CollectionPageSpec }) {
  const products = getProducts(spec.productHandles);
  const { eyebrow, headline, subhead, imageUrl } = spec.hero;

  return (
    <div className="lp-surface" style={themeToCss(spec.theme)}>
      <SiteChrome brand={italicBrand}>
        {/* Collection hero */}
        <section className="px-6 pt-12 pb-16 md:px-12">
          <div className="grid items-end gap-12 md:grid-cols-[1fr_1.2fr]">
            <div>
              {eyebrow && <p className="lp-eyebrow mb-4">{eyebrow}</p>}
              <h1 className="mb-6 text-6xl leading-[1.05] md:text-8xl">{headline}</h1>
              {subhead && <p className="lp-muted max-w-md text-lg leading-relaxed">{subhead}</p>}
              <p className="lp-muted mt-8 text-xs tracking-widest uppercase">
                {products.length} products
              </p>
            </div>
            {imageUrl && (
              <div className="aspect-[5/4] overflow-hidden">
                <img src={imageUrl} alt="" className="h-full w-full object-cover" />
              </div>
            )}
          </div>
        </section>

        {/* Filter bar mock */}
        <div
          className="border-y px-6 py-4 md:px-12"
          style={{ borderColor: 'var(--lp-color-muted, #d6d0c4)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs tracking-widest uppercase">
            <div className="flex gap-6">
              <button>All</button>
              <button className="lp-muted">Tops</button>
              <button className="lp-muted">Bottoms</button>
              <button className="lp-muted">Accessories</button>
            </div>
            <div className="lp-muted">Sort: Featured ▾</div>
          </div>
        </div>

        {/* Product grid */}
        <section className="px-6 py-16 md:px-12">
          <div className="grid gap-x-6 gap-y-14 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Editorial blocks (if any) */}
        {spec.sections?.map((section) => (
          <SectionRenderer key={section.id} section={section} />
        ))}
      </SiteChrome>
    </div>
  );
}
