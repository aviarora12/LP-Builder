import type { TestimonialSection } from '../../lib/types';

export function Testimonial({ section }: { section: TestimonialSection }) {
  const { quote, attribution, role } = section.props;
  return (
    <section className="px-6 py-24 text-center md:px-12">
      <blockquote className="mx-auto max-w-3xl">
        <p className="lp-display mb-8 text-3xl leading-snug italic md:text-4xl">"{quote}"</p>
        <footer className="text-xs tracking-widest uppercase">
          {attribution}
          {role && <span className="lp-muted"> · {role}</span>}
        </footer>
      </blockquote>
    </section>
  );
}
