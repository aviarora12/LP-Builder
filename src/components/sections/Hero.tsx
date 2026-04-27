import type { HeroSection } from '../../lib/types';
import { getProduct } from '../../data/products';

export function Hero({ section }: { section: HeroSection }) {
  const { eyebrow, headline, subhead, ctaLabel, ctaTarget, imageUrl, layout } = section.props;
  const image = imageUrl ?? (ctaTarget && getProduct(ctaTarget)?.imageUrl);

  if (layout === 'centered') {
    return (
      <section className="px-6 py-28 text-center md:px-12">
        {eyebrow && <p className="lp-eyebrow mb-5">{eyebrow}</p>}
        <h1 className="mx-auto mb-5 max-w-4xl text-5xl leading-[1.05] md:text-7xl">{headline}</h1>
        {subhead && <p className="lp-muted mx-auto mb-10 max-w-xl text-lg leading-relaxed">{subhead}</p>}
        <Cta label={ctaLabel} target={ctaTarget} />
      </section>
    );
  }

  if (layout === 'imageBg' && image) {
    return (
      <section
        className="relative flex min-h-[80vh] items-end px-6 py-16 md:px-12"
        style={{ backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.1) 50%, rgba(0,0,0,0))' }} />
        <div className="relative max-w-2xl text-white">
          {eyebrow && <p className="mb-4 text-xs tracking-widest uppercase opacity-90">{eyebrow}</p>}
          <h1 className="mb-4 text-5xl leading-[1.05] md:text-7xl">{headline}</h1>
          {subhead && <p className="mb-8 max-w-lg text-lg leading-relaxed opacity-90">{subhead}</p>}
          <Cta label={ctaLabel} target={ctaTarget} />
        </div>
      </section>
    );
  }

  return (
    <section className="grid items-center gap-12 px-6 py-20 md:grid-cols-[1.1fr_1fr] md:gap-20 md:px-12 md:py-28">
      <div>
        {eyebrow && <p className="lp-eyebrow mb-5">{eyebrow}</p>}
        <h1 className="mb-6 text-5xl leading-[1.05] md:text-7xl">{headline}</h1>
        {subhead && <p className="lp-muted mb-10 max-w-lg text-lg leading-relaxed">{subhead}</p>}
        <Cta label={ctaLabel} target={ctaTarget} />
      </div>
      {image && (
        <div className="aspect-[4/5] overflow-hidden">
          <img src={image} alt="" className="h-full w-full object-cover" />
        </div>
      )}
    </section>
  );
}

function Cta({ label, target }: { label: string; target?: string }) {
  const href = target ? (target.startsWith('http') || target.startsWith('/') ? target : `#product-${target}`) : '#';
  return (
    <a href={href} className="lp-cta">
      {label}
    </a>
  );
}
