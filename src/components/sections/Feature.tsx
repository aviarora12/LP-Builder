import type { FeatureSection } from '../../lib/types';

export function Feature({ section }: { section: FeatureSection }) {
  const { eyebrow, heading, body, bullets, imageUrl, imagePosition } = section.props;
  const reverse = imagePosition === 'left';

  return (
    <section className="grid items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 md:px-12">
      <div className={reverse ? 'md:order-2' : ''}>
        {eyebrow && <p className="lp-eyebrow mb-4">{eyebrow}</p>}
        <h2 className="mb-5 text-3xl leading-tight md:text-5xl">{heading}</h2>
        <p className="lp-muted mb-7 text-base leading-relaxed md:text-lg">{body}</p>
        {bullets && bullets.length > 0 && (
          <ul className="space-y-3">
            {bullets.map((b, i) => (
              <li key={i} className="flex gap-3 text-sm md:text-base">
                <span
                  className="mt-2 h-px w-4 flex-none"
                  style={{ background: 'currentColor', opacity: 0.4 }}
                />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {imageUrl && (
        <div className={`aspect-[4/5] overflow-hidden ${reverse ? 'md:order-1' : ''}`}>
          <img src={imageUrl} alt="" className="h-full w-full object-cover" />
        </div>
      )}
    </section>
  );
}
