import type { TestimonialSection } from '../../lib/types';

export function Testimonial({ section }: { section: TestimonialSection }) {
  const { quote, attribution, role } = section.props;
  return (
    <section className="px-6 py-20 text-center md:px-12">
      <blockquote className="mx-auto max-w-3xl">
        <p className="mb-6 text-2xl font-light italic leading-relaxed md:text-3xl">"{quote}"</p>
        <footer className="text-sm uppercase tracking-widest opacity-70">
          {attribution}
          {role && <span> · {role}</span>}
        </footer>
      </blockquote>
    </section>
  );
}
