import type { EditorialSection } from '../../lib/types';

export function Editorial({ section }: { section: EditorialSection }) {
  const { heading, body, imageUrl } = section.props;
  return (
    <section className="px-6 py-20 md:px-12">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="mb-6 text-3xl md:text-4xl">{heading}</h2>
        <p className="lp-muted mx-auto text-lg leading-relaxed">{body}</p>
      </div>
      {imageUrl && (
        <div className="mx-auto mt-12 max-w-5xl aspect-[2/1] overflow-hidden">
          <img src={imageUrl} alt="" className="h-full w-full object-cover" />
        </div>
      )}
    </section>
  );
}
