import { useState } from 'react';
import type { ProductPageSpec } from '../lib/types';
import { themeToCss } from '../lib/theme';
import { italicBrand } from '../data/brand';
import { getProduct, getProducts } from '../data/products';
import { SiteChrome } from '../components/SiteChrome';
import { ProductCard } from '../components/sections/ProductGrid';
import { SectionRenderer } from '../components/sections/SectionRenderer';

export function ProductPageView({ spec }: { spec: ProductPageSpec }) {
  const product = getProduct(spec.productHandle);
  const related = getProducts(spec.relatedHandles ?? []);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return <div className="p-12">Product not found: {spec.productHandle}</div>;
  }

  const gallery = product.galleryUrls?.length ? product.galleryUrls : [product.imageUrl];

  return (
    <div className="lp-surface" style={themeToCss(spec.theme)}>
      <SiteChrome brand={italicBrand}>
        {/* PDP top: gallery + buy box */}
        <section className="grid gap-10 px-6 py-12 md:grid-cols-[1.2fr_1fr] md:gap-16 md:px-12">
          {/* Gallery */}
          <div>
            <div className="aspect-[4/5] overflow-hidden">
              <img src={gallery[activeImage]} alt={product.title} className="h-full w-full object-cover" />
            </div>
            {gallery.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3">
                {gallery.map((url, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className="aspect-square overflow-hidden"
                    style={{ outline: i === activeImage ? '1px solid currentColor' : 'none' }}
                  >
                    <img src={url} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Buy box */}
          <div className="md:sticky md:top-8 md:self-start">
            {product.subtitle && <p className="lp-eyebrow mb-3">{product.subtitle}</p>}
            <h1 className="mb-4 text-4xl md:text-5xl">{product.title}</h1>
            <div className="mb-6 flex items-baseline gap-3">
              <span className="text-2xl">${product.price}</span>
              {product.comparePrice && (
                <span className="lp-muted line-through opacity-60">${product.comparePrice}</span>
              )}
              {product.factoryNote && (
                <span className="lp-muted ml-auto text-xs tracking-widest uppercase">
                  {product.factoryNote.split(' · ')[1]}
                </span>
              )}
            </div>
            <p className="lp-muted mb-8 text-base leading-relaxed">{product.description}</p>

            {/* Highlights */}
            {spec.highlights.length > 0 && (
              <ul className="mb-8 space-y-2 text-sm">
                {spec.highlights.map((h, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 h-px w-3 flex-none" style={{ background: 'currentColor', opacity: 0.4 }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Size selector mock */}
            <div className="mb-6">
              <div className="mb-3 flex justify-between text-xs tracking-widest uppercase">
                <span>Size</span>
                <button className="lp-muted">Size guide</button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {['XS', 'S', 'M', 'L', 'XL'].map((s, i) => (
                  <button
                    key={s}
                    className="border py-3 text-sm"
                    style={{
                      borderColor: 'currentColor',
                      background: i === 2 ? 'var(--lp-color-primary)' : 'transparent',
                      color: i === 2 ? 'var(--lp-color-bg)' : 'inherit',
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button className="lp-cta w-full">Add to bag — ${product.price}</button>

            {/* Details accordion (simplified) */}
            {product.details && product.details.length > 0 && (
              <div className="mt-10">
                <p className="mb-3 text-xs tracking-widest uppercase">Details</p>
                <ul className="space-y-2 text-sm">
                  {product.details.map((d, i) => (
                    <li key={i} className="lp-muted">{d}</li>
                  ))}
                </ul>
              </div>
            )}
            {product.factoryNote && (
              <p className="lp-muted mt-6 text-xs tracking-widest uppercase">
                Made at {product.factoryNote}
              </p>
            )}
          </div>
        </section>

        {/* Editorial sections below the fold */}
        {spec.sections?.map((section) => (
          <SectionRenderer key={section.id} section={section} />
        ))}

        {/* Related */}
        {related.length > 0 && (
          <section className="px-6 py-20 md:px-12">
            <h2 className="mb-12 text-center text-3xl md:text-4xl">You might also like</h2>
            <div className="grid gap-x-6 gap-y-14 grid-cols-2 md:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </SiteChrome>
    </div>
  );
}
