import type { EditorialPullQuoteSection } from '../../lib/types';
import { Headline } from '../Headline';

export function EditorialPullQuote({ section }: { section: EditorialPullQuoteSection }) {
  const { eyebrow, quote, background = 'paper' } = section.props;
  const bgClass =
    background === 'ink' ? 'bg-ink text-bone' : background === 'bone' ? 'bg-bone' : 'bg-paper';
  return (
    <section className={`${bgClass} px-6 py-28 text-center md:px-12 md:py-32`}>
      <div className="mx-auto max-w-3xl">
        {eyebrow && <p className="lp-edition mb-8 opacity-80">{eyebrow}</p>}
        <Headline
          text={quote}
          as="p"
          className="lp-display text-2xl leading-snug md:text-4xl"
        />
      </div>
    </section>
  );
}
