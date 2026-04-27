import type { AnnouncementBarSection } from '../../lib/types';

export function AnnouncementBar({ section }: { section: AnnouncementBarSection }) {
  const { items, background } = section.props;
  const bg = background === 'navy' ? 'bg-stripe-navy' : 'bg-ink';
  return (
    <div className={`${bg} text-bone`}>
      <div className="mx-auto flex max-w-screen-2xl items-center justify-center gap-3 px-6 py-2.5 text-center md:px-12">
        <p className="lp-edition opacity-95">{items.join('  ·  ')}</p>
      </div>
    </div>
  );
}
