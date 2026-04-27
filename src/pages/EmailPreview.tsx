import type { EmailBlock, EmailSpec } from '../lib/types';
import { themeToCss } from '../lib/theme';
import { getProducts } from '../data/products';

// Klaviyo-style email preview rendered inside a 600px frame against a neutral
// backdrop. Uses Italic tokens but stays on white so it reads as an email.
export function EmailPreview({ spec }: { spec: EmailSpec }) {
  return (
    <div className="min-h-screen bg-bone py-10">
      {/* Inbox preview strip */}
      <div className="mx-auto mb-4 max-w-[600px] px-4 text-xs text-ink/70">
        <div className="border border-ink/10 bg-white p-4">
          <div className="mb-1 flex justify-between">
            <span className="lp-display text-ink">{spec.fromName}</span>
            <span>now</span>
          </div>
          <div className="lp-display text-ink">{spec.subject}</div>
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
        <div className="border-b border-ink/10 px-8 py-6 text-center">
          <p className="lp-wordmark text-base">{block.brandText}</p>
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
              <p className="mb-7 text-sm leading-relaxed text-ink/70">{block.subhead}</p>
            )}
            {block.ctaLabel && (
              <a
                href="#"
                className="inline-block bg-ink px-7 py-3 text-[11px] font-normal tracking-[0.18em] uppercase text-bone"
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
          <p className="text-sm leading-relaxed text-ink/85">{block.body}</p>
        </div>
      );
    case 'productRow': {
      const products = getProducts(block.productHandles);
      return (
        <div className="px-8 py-6">
          {block.heading && (
            <p className="lp-eyebrow mb-6 text-center">{block.heading}</p>
          )}
          <div className="grid grid-cols-3 gap-4">
            {products.map((p) => (
              <a key={p.id} href="#" className="block">
                <div className="aspect-[4/5] mb-2 overflow-hidden bg-paper">
                  <img src={p.imageUrl} alt={p.title} className="h-full w-full object-cover" />
                </div>
                <p className="lp-display text-xs leading-snug">{p.title}</p>
                <p className="text-[11px] text-ink/60">${p.price}</p>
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
            className="inline-block bg-ink px-7 py-3 text-[11px] font-normal tracking-[0.18em] uppercase text-bone"
          >
            {block.label}
          </a>
        </div>
      );
    case 'divider':
      return (
        <div className="px-8">
          <div className="border-t border-ink/10" />
        </div>
      );
    case 'footer':
      return (
        <div className="border-t border-ink/10 bg-paper px-8 py-8 text-center">
          <p className="mb-2 text-[11px] leading-relaxed text-ink/60">{block.address}</p>
          {block.unsubscribeText && (
            <p className="text-[11px] text-ink/60">{block.unsubscribeText}</p>
          )}
        </div>
      );
  }
}
