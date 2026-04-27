import type { EditorialSection } from '../../lib/types';

export function Editorial({ section }: { section: EditorialSection }) {
  const { eyebrow, heading, body, imageUrl, imagePosition = 'right', caption } = section.props;

  if (!imageUrl) {
    // single-statement editorial — centered, paper background
    return (
      <section className="px-6 py-24 text-center md:px-12">
        <div className="mx-auto max-w-3xl">
          {eyebrow && <p className="lp-eyebrow mb-6">{eyebrow}</p>}
          <h2 className="text-3xl leading-snug md:text-5xl">{heading}</h2>
          {body && <p className="lp-muted mx-auto mt-6 max-w-xl text-lg leading-relaxed">{body}</p>}
        </div>
      </section>
    );
  }

  const reverse = imagePosition === 'left';
  const paragraphs = body.split('\n\n').filter(Boolean);

  return (
    <section className="grid items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 md:px-12">
      <div className={reverse ? 'md:order-2' : ''}>
        {eyebrow && <p className="lp-eyebrow mb-5">{eyebrow}</p>}
        <h2 className="mb-6 text-3xl leading-tight md:text-5xl">{heading}</h2>
        <div className="space-y-4">
          {paragraphs.map((p, i) => (
            <p key={i} className="lp-muted text-base leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </div>
      <div className={`relative aspect-[4/5] overflow-hidden ${reverse ? 'md:order-1' : ''}`}>
        <img src={imageUrl} alt="" className="h-full w-full object-cover" />
        {caption && (
          <p className="lp-caption absolute bottom-4 left-4 bg-paper/85 px-2 py-1 text-ink backdrop-blur">
            {caption}
          </p>
        )}
      </div>
    </section>
  );
}
