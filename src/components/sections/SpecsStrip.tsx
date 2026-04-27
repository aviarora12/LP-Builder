import type { SpecsStripSection } from '../../lib/types';

export function SpecsStrip({ section }: { section: SpecsStripSection }) {
  const { background, items } = section.props;
  const bg =
    background === 'ink'
      ? 'bg-ink text-bone'
      : background === 'navy'
        ? 'bg-stripe-navy text-bone'
        : 'bg-bone text-ink';
  return (
    <section className={`${bg} px-6 py-20 md:px-12`}>
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-y-10 md:grid-cols-4">
        {items.map((item, i) => (
          <div key={i} className="text-center">
            <p
              className="lp-display leading-none"
              style={{ fontSize: 'clamp(40px, 6vw, 76px)' }}
            >
              {renderValue(item.value)}
            </p>
            <p className="lp-edition mt-3 opacity-80">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// Numbers can include serif italic units ("3×", "68\"") — anything wrapped in
// *asterisks* renders italic.
function renderValue(value: string) {
  const parts = value.split(/(\*[^*]+\*)/g);
  return parts.map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : part,
  );
}
