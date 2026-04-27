import { useState } from 'react';
import type { ProductPageSpec } from '../lib/types';
import { themeToCss } from '../lib/theme';
import { italicBrand } from '../data/brand';
import { getProduct, getProducts } from '../data/products';
import { SiteChrome } from '../components/SiteChrome';
import { ProductCard } from '../components/sections/ProductGrid';
import { SectionRenderer } from '../components/sections/SectionRenderer';

const COLORWAYS = [
  { name: 'Bone', hex: '#EFE8DA' },
  { name: 'Ink', hex: '#1A1611' },
  { name: 'Stripe-navy', hex: '#1B2640' },
];
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

// Revised PDP layout per /docs/skills/pdp-page.md.
// Pre-buy-box sections (announcement, breadcrumb) render above the gallery.
// Editorial sections (factory, specs, comparison, care, FAQ) render below.
export function ProductPageView({ spec }: { spec: ProductPageSpec }) {
  const product = getProduct(spec.productHandle);
  const related = getProducts(spec.relatedHandles ?? []);
  const [activeImage, setActiveImage] = useState(0);
  const [colorway, setColorway] = useState(0);
  const [size, setSize] = useState(2);

  if (!product) {
    return <div className="p-12">Product not found: {spec.productHandle}</div>;
  }

  const gallery = product.galleryUrls?.length ? product.galleryUrls : [product.imageUrl];

  // Split sections: chrome (above the gallery) vs editorial (below the fold).
  const chromeSections = (spec.sections ?? []).filter(
    (s) => s.type === 'announcementBar' || s.type === 'breadcrumb',
  );
  const editorialSections = (spec.sections ?? []).filter(
    (s) => s.type !== 'announcementBar' && s.type !== 'breadcrumb',
  );

  return (
    <div className="lp-surface" style={themeToCss(spec.theme)}>
      <SiteChrome brand={italicBrand}>
        {chromeSections.map((s) => (
          <SectionRenderer key={s.id} section={s} />
        ))}

        {/* Main PDP grid: gallery + sticky buy box */}
        <section className="grid gap-10 px-6 py-10 md:grid-cols-[1fr_460px] md:gap-16 md:px-12">
          {/* Gallery */}
          <div>
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={gallery[activeImage]}
                alt={product.title}
                className="h-full w-full object-cover"
              />
              <p className="lp-caption absolute bottom-4 left-4 bg-paper/85 px-2 py-1 text-ink backdrop-blur">
                00{activeImage + 1} · {product.subtitle ?? 'Italic'} · cold-press 35mm
              </p>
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

          {/* Buy box (sticky on desktop) */}
          <div className="md:sticky md:top-24 md:self-start">
            <p className="lp-edition mb-3">Volume 01 · No. 001 · {product.subtitle ?? 'Italic'}</p>
            <h1 className="lp-display mb-2 text-3xl leading-tight md:text-5xl">{product.title}</h1>
            {product.subtitle && (
              <p className="lp-italic mb-6 text-base">{factoryTagline(product.factoryNote)}</p>
            )}

            {/* Reviews row */}
            <div className="mb-5 flex items-center gap-3">
              <span className="text-sm tracking-wide">★★★★★</span>
              <span className="lp-muted text-xs">4.9 · 248 reviews</span>
            </div>

            {/* Price */}
            <div className="mb-6 flex items-baseline gap-3">
              <span className="lp-display text-2xl">${product.price}</span>
              {product.comparePrice && (
                <span className="lp-muted text-sm">
                  <span className="line-through decoration-1">${product.comparePrice}</span>{' '}
                  elsewhere
                </span>
              )}
            </div>

            <p className="lp-muted mb-7 text-sm leading-relaxed md:text-base">
              {product.description}
            </p>

            {/* Colorway */}
            <div className="mb-6">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="lp-eyebrow">Colorway</span>
                <span className="lp-muted text-xs">{COLORWAYS[colorway].name}</span>
              </div>
              <div className="flex gap-3">
                {COLORWAYS.map((c, i) => (
                  <button
                    key={c.hex}
                    onClick={() => setColorway(i)}
                    aria-label={c.name}
                    className="h-10 w-10 rounded-full border"
                    style={{
                      background: c.hex,
                      borderColor: i === colorway ? 'currentColor' : 'transparent',
                      outline: i === colorway ? '1px solid currentColor' : 'none',
                      outlineOffset: '2px',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-6">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="lp-eyebrow">Size</span>
                <button className="lp-muted text-xs">Size guide</button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {SIZES.map((s, i) => (
                  <button
                    key={s}
                    onClick={() => setSize(i)}
                    className="border py-3 text-sm"
                    style={{
                      borderColor: 'currentColor',
                      background: i === size ? 'var(--lp-color-fg)' : 'transparent',
                      color: i === size ? 'var(--lp-color-bg)' : 'inherit',
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button className="lp-cta mb-3 w-full">
              Add to bag — ${product.price}
            </button>

            {/* Trust strip */}
            <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="lp-eyebrow mb-1">Ships in</p>
                <p>2 business days</p>
              </div>
              <div>
                <p className="lp-eyebrow mb-1">Returns</p>
                <p>Free, within 30 days</p>
              </div>
            </div>

            {/* Quick specs */}
            {spec.highlights.length > 0 && (
              <div className="mt-8 border-t pt-6" style={{ borderColor: 'currentColor' }}>
                <ul className="space-y-3 text-sm">
                  {spec.highlights.map((h, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="lp-muted mt-2 h-px w-3 flex-none bg-current opacity-40" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Accordion: Details / Care / Shipping */}
            <div className="mt-8 space-y-0">
              <DetailsAccordion product={product} />
            </div>
          </div>
        </section>

        {/* Editorial sections below the fold */}
        {editorialSections.map((section) => (
          <SectionRenderer key={section.id} section={section} />
        ))}

        {/* Pair it with */}
        {related.length > 0 && (
          <section className="px-6 py-20 md:px-12">
            <header className="mb-12 text-center">
              <p className="lp-eyebrow mb-3">— Pair it with</p>
              <h2 className="text-3xl md:text-5xl">A short list.</h2>
            </header>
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

function DetailsAccordion({ product }: { product: { details?: string[]; factoryNote?: string } }) {
  const [open, setOpen] = useState<string | null>('details');
  const items = [
    {
      key: 'details',
      label: 'Details',
      body: (
        <ul className="lp-muted mt-2 space-y-1 text-sm">
          {(product.details ?? []).map((d, i) => (
            <li key={i}>— {d}</li>
          ))}
        </ul>
      ),
    },
    {
      key: 'specs',
      label: 'Specifications',
      body: (
        <p className="lp-muted mt-2 text-sm leading-relaxed">
          {product.factoryNote ? `Made at ${product.factoryNote}.` : 'Specifications available on request.'}
        </p>
      ),
    },
    {
      key: 'care',
      label: 'Care',
      body: (
        <p className="lp-muted mt-2 text-sm leading-relaxed">
          Hand wash cold or dry clean. Lay flat to dry. Steam to relax fibers between wears.
        </p>
      ),
    },
    {
      key: 'shipping',
      label: 'Shipping',
      body: (
        <p className="lp-muted mt-2 text-sm leading-relaxed">
          Ships in 2 business days. Free over $150. Free returns within 30 days.
        </p>
      ),
    },
  ];
  return (
    <div>
      {items.map((item) => (
        <div key={item.key} className="border-t" style={{ borderColor: 'currentColor' }}>
          <button
            onClick={() => setOpen(open === item.key ? null : item.key)}
            className="flex w-full items-center justify-between py-4 text-left"
          >
            <span className="lp-eyebrow">{item.label}</span>
            <span
              className="text-lg"
              style={{
                transform: open === item.key ? 'rotate(45deg)' : 'rotate(0)',
                transition: 'transform 0.2s ease',
              }}
            >
              +
            </span>
          </button>
          {open === item.key && <div className="pb-4">{item.body}</div>}
        </div>
      ))}
    </div>
  );
}

function factoryTagline(note?: string): string {
  if (!note) return '';
  // "King Deer Cashmere · Inner Mongolia, China" → "Knit at King Deer, Inner Mongolia."
  const [factory, location] = note.split(' · ');
  return `Made at ${factory}, ${location?.split(',')[0] ?? ''}.`.replace(' .', '.');
}
