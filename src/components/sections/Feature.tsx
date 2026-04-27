import type { FeatureSection } from '../../lib/types';

export function Feature({ section }: { section: FeatureSection }) {
  const { heading, body, bullets, imageUrl, imagePosition } = section.props;
  const reverse = imagePosition === 'left';

  return (
    <section className="grid items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-12">
      <div className={reverse ? 'md:order-2' : ''}>
        <h2 className="mb-4 text-4xl font-semibold">{heading}</h2>
        <p className="mb-6 text-lg opacity-80">{body}</p>
        {bullets && bullets.length > 0 && (
          <ul className="space-y-2">
            {bullets.map((b, i) => (
              <li key={i} className="flex gap-3">
                <span className="lp-accent">→</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {imageUrl && (
        <div className={`aspect-[4/5] overflow-hidden rounded-lg ${reverse ? 'md:order-1' : ''}`}>
          <img src={imageUrl} alt="" className="h-full w-full object-cover" />
        </div>
      )}
    </section>
  );
}
