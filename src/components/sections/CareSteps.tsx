import type { CareStepsSection } from '../../lib/types';

const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'];

export function CareSteps({ section }: { section: CareStepsSection }) {
  const { eyebrow, heading, steps } = section.props;
  return (
    <section className="px-6 py-20 md:px-12">
      <header className="mx-auto mb-12 max-w-3xl text-center">
        {eyebrow && <p className="lp-eyebrow mb-3">{eyebrow}</p>}
        {heading && <h2 className="text-3xl md:text-5xl">{heading}</h2>}
      </header>
      <div className="mx-auto grid max-w-5xl gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <div key={i}>
            <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-current">
              <span className="lp-display text-sm">{ROMAN[i] ?? `${i + 1}`}</span>
            </div>
            <h3 className="lp-display mb-2 text-lg">{step.label}</h3>
            <p className="lp-muted text-sm leading-relaxed">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
