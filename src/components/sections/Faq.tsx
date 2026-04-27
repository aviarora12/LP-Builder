import { useState } from 'react';
import type { FaqSection } from '../../lib/types';

export function Faq({ section }: { section: FaqSection }) {
  const { heading, items } = section.props;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="px-6 py-20 md:px-12">
      {heading && (
        <h2 className="mx-auto mb-12 max-w-3xl text-center text-3xl md:text-4xl">{heading}</h2>
      )}
      <div className="mx-auto max-w-2xl">
        {items.map((item, i) => (
          <div key={i} className="border-b" style={{ borderColor: 'var(--lp-color-muted, #B8AE9C)' }}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between py-5 text-left"
            >
              <span className="lp-display text-lg md:text-xl">{item.q}</span>
              <span
                className="ml-4 text-2xl"
                style={{
                  transform: open === i ? 'rotate(45deg)' : 'rotate(0)',
                  transition: 'transform 0.2s ease',
                }}
              >
                +
              </span>
            </button>
            {open === i && (
              <p className="lp-muted pb-5 text-sm leading-relaxed md:text-base">{item.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
