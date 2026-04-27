import type { BrandKit } from '../lib/types';

// Italic site chrome (header + footer). The `variant` controls nav treatment:
// - "default" — paper-bg with backdrop blur, ink links (PDP / collection / convert).
// - "editorial" — sticky transparent nav with mix-blend-mode: difference, so it
//   inverts against whatever section sits below it (per editorial-page.md).

export function SiteChrome({
  brand,
  variant = 'default',
  children,
}: {
  brand: BrandKit;
  variant?: 'default' | 'editorial';
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader brand={brand} variant={variant} />
      {children}
      <SiteFooter brand={brand} />
    </>
  );
}

function SiteHeader({ brand, variant }: { brand: BrandKit; variant: 'default' | 'editorial' }) {
  if (variant === 'editorial') {
    return (
      <header className="lp-nav-difference fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-6 py-5 md:px-12">
          <nav className="hidden gap-7 text-[10px] tracking-edition uppercase md:flex">
            <a href="#">Shop</a>
            <a href="#">Editorial</a>
            <a href="#">Story</a>
          </nav>
          <a href="#" className="lp-wordmark text-base">
            {brand.logoText ?? brand.brandName}
          </a>
          <div className="flex items-center gap-5 text-[10px] tracking-edition uppercase">
            <a href="#" className="hidden md:inline">
              Search
            </a>
            <a href="#" className="hidden md:inline">
              Account
            </a>
            <a href="#">Bag (0)</a>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header
      className="sticky top-0 z-40 backdrop-blur"
      style={{
        background: 'color-mix(in oklab, var(--lp-color-bg) 88%, transparent)',
        borderBottom: '1px solid color-mix(in oklab, var(--lp-color-fg) 10%, transparent)',
      }}
    >
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-6 py-5 md:px-12">
        <nav className="hidden gap-7 text-[10px] tracking-edition uppercase md:flex">
          <a href="#">New</a>
          <a href="#">Cashmere</a>
          <a href="#">Leather</a>
          <a href="#">Home</a>
          <a href="#">Sale</a>
        </nav>
        <a href="#" className="lp-wordmark text-base">
          {brand.logoText ?? brand.brandName}
        </a>
        <div className="flex items-center gap-5 text-[10px] tracking-edition uppercase">
          <a href="#" className="hidden md:inline">
            Search
          </a>
          <a href="#" className="hidden md:inline">
            Account
          </a>
          <a href="#">Bag (0)</a>
        </div>
      </div>
    </header>
  );
}

function SiteFooter({ brand }: { brand: BrandKit }) {
  return (
    <footer
      className="mt-24 border-t"
      style={{ borderColor: 'color-mix(in oklab, var(--lp-color-fg) 12%, transparent)' }}
    >
      <div className="mx-auto grid max-w-screen-2xl gap-10 px-6 py-14 md:grid-cols-4 md:px-12">
        <div>
          <p className="lp-wordmark mb-4 text-base">{brand.logoText ?? brand.brandName}</p>
          <p className="lp-muted text-sm leading-relaxed">
            Factory-direct from the same workshops as Loro Piana, Prada, and Gucci. No retail markup,
            no licensing, no logos on doors.
          </p>
        </div>
        <FooterCol heading="Shop">
          <FooterLink>Cashmere</FooterLink>
          <FooterLink>Leather</FooterLink>
          <FooterLink>Denim</FooterLink>
          <FooterLink>Silk</FooterLink>
          <FooterLink>Home</FooterLink>
        </FooterCol>
        <FooterCol heading="Help">
          <FooterLink>Shipping &amp; returns</FooterLink>
          <FooterLink>Lifetime repairs</FooterLink>
          <FooterLink>Size guide</FooterLink>
          <FooterLink>Contact</FooterLink>
        </FooterCol>
        <FooterCol heading="The factory letter">
          <p className="lp-muted text-sm">
            One email a month. Factory tours, restocks, and the occasional unpopular opinion.
          </p>
          <form className="mt-3 flex border" style={{ borderColor: 'currentColor' }}>
            <input
              className="flex-1 bg-transparent px-3 py-2 text-sm outline-none"
              placeholder="Email address"
            />
            <button
              className="border-l px-4 text-[10px] tracking-edition uppercase"
              style={{ borderColor: 'currentColor' }}
            >
              Join
            </button>
          </form>
        </FooterCol>
      </div>
      <div
        className="border-t px-6 py-5 text-xs md:px-12"
        style={{ borderColor: 'color-mix(in oklab, var(--lp-color-fg) 10%, transparent)' }}
      >
        <div className="lp-muted mx-auto flex max-w-screen-2xl items-center justify-between">
          <span>
            © {new Date().getFullYear()} {brand.brandName}
          </span>
          <div className="flex gap-5">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="lp-eyebrow mb-3">{heading}</p>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
}

function FooterLink({ children }: { children: React.ReactNode }) {
  return (
    <li>
      <a href="#" className="text-sm">
        {children}
      </a>
    </li>
  );
}
