import type { EmailBlock, EmailSpec } from '../lib/types';
import { themeToCss } from '../lib/theme';
import { getProducts } from '../data/products';

// Klaviyo-style email preview. Rendered inside a 600px-wide "device frame"
// against a neutral backdrop so it reads as an email, not a webpage.
export function EmailPreview({ spec }: { spec: EmailSpec }) {
  return (
    <div className="min-h-screen bg-neutral-100 py-10">
      {/* Email metadata strip — like the top of an inbox preview */}
      <div className="mx-auto mb-4 max-w-[600px] px-4 text-xs text-neutral-600">
        <div className="rounded border border-neutral-200 bg-white p-4">
          <div className="mb-1 flex justify-between">
            <span className="font-medium text-neutral-900">{spec.fromName}</span>
            <span>now</span>
          </div>
          <div className="font-medium text-neutral-900">{spec.subject}</div>
          <div className="truncate">{spec.preheader}</div>
        </div>
      </div>

      {/* Email body */}
      <div
        className="email-surface mx-auto max-w-[600px] shadow-sm"
        style={themeToCss(spec.theme)}
      >
        {spec.blocks.map((block, i) => (
          <BlockRenderer key={i} block={block} />
        ))}
      </div>
    </div>
  );
}

function BlockRenderer({ block }: { block: EmailBlock }) {
  switch (block.type) {
    case 'header':
      return (
        <div className="border-b border-neutral-200 px-8 py-6 text-center">
          <p
            className="text-2xl tracking-tight"
            style={{ fontFamily: 'var(--lp-font-heading)' }}
          >
            {block.brandText}
          </p>
        </div>
      );
    case 'hero':
      return (
        <div>
          {block.imageUrl && (
            <div className="aspect-[4/3] overflow-hidden">
              <img src={block.imageUrl} alt="" className="h-full w-full object-cover" />
            </div>
          )}
          <div className="px-8 py-10 text-center">
            <h1 className="mb-4 text-3xl leading-tight">{block.headline}</h1>
            {block.subhead && (
              <p className="mb-7 text-base leading-relaxed text-neutral-600">{block.subhead}</p>
            )}
            {block.ctaLabel && (
              <a
                href="#"
                className="inline-block px-7 py-3 text-xs font-medium tracking-widest uppercase"
                style={{
                  background: 'var(--lp-color-primary, #1a1a1a)',
                  color: 'var(--lp-color-bg, #fff)',
                }}
              >
                {block.ctaLabel}
              </a>
            )}
          </div>
        </div>
      );
    case 'text':
      return (
        <div className="px-8 py-6">
          <p className="text-base leading-relaxed text-neutral-700">{block.body}</p>
        </div>
      );
    case 'productRow': {
      const products = getProducts(block.productHandles);
      return (
        <div className="px-8 py-6">
          {block.heading && (
            <h3 className="mb-6 text-center text-lg" style={{ fontFamily: 'var(--lp-font-heading)' }}>
              {block.heading}
            </h3>
          )}
          <div className="grid grid-cols-3 gap-4">
            {products.map((p) => (
              <a key={p.id} href="#" className="block">
                <div className="aspect-[4/5] mb-2 overflow-hidden bg-neutral-100">
                  <img src={p.imageUrl} alt={p.title} className="h-full w-full object-cover" />
                </div>
                <p className="text-xs leading-snug">{p.title}</p>
                <p className="text-xs text-neutral-500">${p.price}</p>
              </a>
            ))}
          </div>
        </div>
      );
    }
    case 'cta':
      return (
        <div className="px-8 py-6 text-center">
          <a
            href={block.target}
            className="inline-block px-7 py-3 text-xs font-medium tracking-widest uppercase"
            style={{
              background: 'var(--lp-color-primary, #1a1a1a)',
              color: 'var(--lp-color-bg, #fff)',
            }}
          >
            {block.label}
          </a>
        </div>
      );
    case 'divider':
      return (
        <div className="px-8">
          <div className="border-t border-neutral-200" />
        </div>
      );
    case 'footer':
      return (
        <div className="border-t border-neutral-200 bg-neutral-50 px-8 py-8 text-center">
          <p className="mb-2 text-xs leading-relaxed text-neutral-500">{block.address}</p>
          {block.unsubscribeText && (
            <p className="text-xs text-neutral-500">{block.unsubscribeText}</p>
          )}
        </div>
      );
  }
}
