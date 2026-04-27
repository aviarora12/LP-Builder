import type { BreadcrumbSection } from '../../lib/types';

export function Breadcrumb({ section }: { section: BreadcrumbSection }) {
  const { crumbs } = section.props;
  return (
    <nav className="border-y border-ink/10 px-6 py-3 md:px-12">
      <ol className="mx-auto flex max-w-screen-2xl flex-wrap items-center gap-2 text-[10px] tracking-edition uppercase">
        {crumbs.map((crumb, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span className="lp-muted">/</span>}
            {crumb.href ? (
              <a href={crumb.href} className={i === crumbs.length - 1 ? '' : 'lp-muted'}>
                {crumb.label}
              </a>
            ) : (
              <span className={i === crumbs.length - 1 ? '' : 'lp-muted'}>{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
