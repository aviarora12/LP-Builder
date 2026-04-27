import type { ComparisonSection } from '../../lib/types';

export function Comparison({ section }: { section: ComparisonSection }) {
  const { heading, subhead, rows, usLabel = 'Us', themLabel = 'Them' } = section.props;
  return (
    <section className="px-6 py-20 md:px-12">
      <header className="mx-auto mb-12 max-w-3xl text-center">
        <h2 className="mb-4 text-4xl md:text-5xl">{heading}</h2>
        {subhead && <p className="lp-muted text-lg leading-relaxed">{subhead}</p>}
      </header>
      <div className="mx-auto max-w-3xl">
        <div className="grid grid-cols-3 border-b py-3 text-xs tracking-widest uppercase" style={{ borderColor: 'var(--lp-color-muted, #d6d0c4)' }}>
          <span />
          <span className="text-center font-medium" style={{ color: 'var(--lp-color-accent)' }}>{usLabel}</span>
          <span className="lp-muted text-center">{themLabel}</span>
        </div>
        {rows.map((row, i) => (
          <div
            key={i}
            className="grid grid-cols-3 border-b py-4 text-sm"
            style={{ borderColor: 'var(--lp-color-muted, #d6d0c4)' }}
          >
            <span className="lp-muted">{row.label}</span>
            <span className="text-center font-medium">{row.us}</span>
            <span className="lp-muted text-center">{row.them}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
