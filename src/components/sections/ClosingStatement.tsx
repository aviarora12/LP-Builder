import type { ClosingStatementSection } from '../../lib/types';
import { Headline } from '../Headline';

export function ClosingStatement({ section }: { section: ClosingStatementSection }) {
  const { eyebrow, headline, ctaLabel, ctaTarget, background } = section.props;
  const bg =
    background === 'navy'
      ? 'bg-stripe-navy text-bone'
      : background === 'paper'
        ? 'bg-paper text-ink'
        : 'bg-ink text-bone';
  const href = ctaTarget
    ? ctaTarget.startsWith('http') || ctaTarget.startsWith('/')
      ? ctaTarget
      : `#product-${ctaTarget}`
    : '#';
  return (
    <section className={`${bg} flex min-h-[60vh] items-center px-6 py-28 md:px-12 md:py-36`}>
      <div className="mx-auto w-full max-w-4xl text-center">
        {eyebrow && <p className="lp-edition mb-8 opacity-80">{eyebrow}</p>}
        <Headline
          text={headline}
          as="h2"
          className="lp-display lp-closing-headline leading-[0.95]"
        />
        {ctaLabel && (
          <a href={href} className="lp-cta-outline mt-12">
            {ctaLabel}
          </a>
        )}
      </div>
    </section>
  );
}
