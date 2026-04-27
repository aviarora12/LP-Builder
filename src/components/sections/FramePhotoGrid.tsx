import type { FramePhotoGridSection } from '../../lib/types';

export function FramePhotoGrid({ section }: { section: FramePhotoGridSection }) {
  const { frames } = section.props;
  return (
    <section className="bg-ink">
      <div className="grid grid-cols-1 gap-0 md:grid-cols-3">
        {frames.map((f, i) => (
          <figure key={i} className="relative aspect-[4/5] overflow-hidden">
            <img src={f.imageUrl} alt={f.label} className="h-full w-full object-cover" />
            <figcaption className="absolute bottom-4 left-4 max-w-[60%] bg-ink/60 px-3 py-2 text-bone backdrop-blur">
              <p className="lp-display text-sm">{f.label}</p>
              <p className="lp-caption mt-1 opacity-80">{f.meta}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
