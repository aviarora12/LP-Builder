import type { ValuePropsSection } from '../../lib/types';

export function ValueProps({ section }: { section: ValuePropsSection }) {
  const { heading, items } = section.props;
  return (
    <section className="px-6 py-20 md:px-12">
      {heading && (
        <h2 className="mx-auto mb-14 max-w-3xl text-center text-3xl md:text-5xl">{heading}</h2>
      )}
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <div key={i}>
            <h3 className="lp-display mb-3 text-xl md:text-2xl">{item.title}</h3>
            <p className="lp-muted text-sm leading-relaxed md:text-base">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
