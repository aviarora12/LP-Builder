import type { TestimonialSection } from '../../lib/types';

export function Testimonial({ section }: { section: TestimonialSection }) {
  const { quote, attribution, role } = section.props;
  return (
    <section className="px-6 py-24 text-center md:px-12">
      <blockquote className="mx-auto max-w-3xl">
        <p className="lp-display mb-8 text-2xl leading-snug md:text-4xl">
          <em>&ldquo;{quote}&rdquo;</em>
        </p>
        <footer className="lp-edition">
          {attribution}
          {role && <span className="lp-muted"> · {role}</span>}
        </footer>
      </blockquote>
    </section>
  );
}
