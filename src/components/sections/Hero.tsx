import type { HeroSection, Product } from '../../lib/types';

interface Props {
  section: HeroSection;
  products: Map<string, Product>;
}

export function Hero({ section, products }: Props) {
  const { eyebrow, headline, subhead, ctaLabel, ctaTarget, imageUrl, layout } = section.props;
  const image = imageUrl ?? (ctaTarget && products.get(ctaTarget)?.imageUrl);

  if (layout === 'centered') {
    return (
      <section className="px-6 py-24 text-center">
        {eyebrow && <p className="lp-accent mb-3 text-sm uppercase tracking-widest">{eyebrow}</p>}
        <h1 className="mx-auto mb-4 max-w-3xl text-5xl font-semibold leading-tight md:text-6xl">{headline}</h1>
        <p className="mx-auto mb-8 max-w-xl text-lg opacity-80">{subhead}</p>
        <CTA label={ctaLabel} target={ctaTarget} />
      </section>
    );
  }

  if (layout === 'imageBg' && image) {
    return (
      <section
        className="relative flex min-h-[80vh] items-center px-6 py-24"
        style={{ backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative max-w-2xl text-white">
          {eyebrow && <p className="mb-3 text-sm uppercase tracking-widest">{eyebrow}</p>}
          <h1 className="mb-4 text-5xl font-semibold leading-tight md:text-6xl">{headline}</h1>
          <p className="mb-8 text-lg opacity-90">{subhead}</p>
          <CTA label={ctaLabel} target={ctaTarget} />
        </div>
      </section>
    );
  }

  // split (default)
  return (
    <section className="grid items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-12 md:py-24">
      <div>
        {eyebrow && <p className="lp-accent mb-3 text-sm uppercase tracking-widest">{eyebrow}</p>}
        <h1 className="mb-4 text-5xl font-semibold leading-tight md:text-6xl">{headline}</h1>
        <p className="mb-8 text-lg opacity-80">{subhead}</p>
        <CTA label={ctaLabel} target={ctaTarget} />
      </div>
      {image && (
        <div className="aspect-[4/5] overflow-hidden rounded-lg">
          <img src={image} alt="" className="h-full w-full object-cover" />
        </div>
      )}
    </section>
  );
}

function CTA({ label, target }: { label: string; target?: string }) {
  const href = target ? (target.startsWith('http') ? target : `#product-${target}`) : '#';
  return (
    <a href={href} className="lp-cta inline-block px-8 py-3 text-sm font-medium uppercase tracking-wider">
      {label}
    </a>
  );
}
