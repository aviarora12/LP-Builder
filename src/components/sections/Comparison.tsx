import type { ComparisonSection } from '../../lib/types';

export function Comparison({ section }: { section: ComparisonSection }) {
  const { heading, subhead, rows, usLabel = 'Italic', themLabel = 'Elsewhere' } = section.props;
  return (
    <section className="px-6 py-20 md:px-12">
      <header className="mx-auto mb-12 max-w-3xl text-center">
        <h2 className="mb-4 text-3xl md:text-5xl">{heading}</h2>
        {subhead && <p className="lp-muted text-base leading-relaxed md:text-lg">{subhead}</p>}
      </header>
      <div className="mx-auto max-w-3xl">
        <div
          className="grid grid-cols-3 border-b py-3 text-[10px] tracking-edition uppercase"
          style={{ borderColor: 'var(--lp-color-muted, #B8AE9C)' }}
        >
          <span />
          <span className="text-center">{usLabel}</span>
          <span className="lp-muted text-center">{themLabel}</span>
        </div>
        {rows.map((row, i) => (
          <div
            key={i}
            className="grid grid-cols-3 border-b py-4 text-sm"
            style={{ borderColor: 'var(--lp-color-muted, #B8AE9C)' }}
          >
            <span className="lp-muted">{row.label}</span>
            <span className="text-center">{row.us}</span>
            <span className="lp-muted text-center line-through decoration-1">{row.them}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
