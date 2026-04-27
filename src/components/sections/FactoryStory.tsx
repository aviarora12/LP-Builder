import type { FactoryStorySection } from '../../lib/types';

export function FactoryStory({ section }: { section: FactoryStorySection }) {
  const { eyebrow, heading, body, location, imageUrl } = section.props;
  return (
    <section className="grid gap-0 md:grid-cols-2">
      <div className="aspect-[4/5] overflow-hidden md:aspect-auto">
        <img src={imageUrl} alt={location} className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-col justify-center px-6 py-16 md:px-16">
        {eyebrow && <p className="lp-eyebrow mb-4">{eyebrow}</p>}
        <h2 className="mb-6 text-4xl md:text-5xl">{heading}</h2>
        <p className="lp-muted mb-6 text-lg leading-relaxed">{body}</p>
        <p className="text-xs tracking-widest uppercase">{location}</p>
      </div>
    </section>
  );
}
