import type { FactoryStorySection } from '../../lib/types';

export function FactoryStory({ section }: { section: FactoryStorySection }) {
  const { eyebrow, heading, body, location, imageUrl } = section.props;
  const paragraphs = body.split('\n\n').filter(Boolean);
  return (
    <section className="grid gap-0 md:grid-cols-2">
      <div className="aspect-[4/5] overflow-hidden md:aspect-auto">
        <img src={imageUrl} alt={location} className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-col justify-center px-6 py-16 md:px-16">
        {eyebrow && <p className="lp-eyebrow mb-4">{eyebrow}</p>}
        <h2 className="mb-6 text-3xl leading-tight md:text-5xl">{heading}</h2>
        <div className="space-y-4">
          {paragraphs.map((p, i) => (
            <p key={i} className="lp-muted text-base leading-relaxed md:text-lg">
              {p}
            </p>
          ))}
        </div>
        <p className="lp-edition mt-8">{location}</p>
      </div>
    </section>
  );
}
