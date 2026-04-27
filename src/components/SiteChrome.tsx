import type { BrandKit } from '../lib/types';

// Italic-style chrome (header + footer) that wraps generated landing/collection/PDP
// surfaces so they look like a real Hydrogen storefront, not a floating page.

export function SiteChrome({
  brand,
  children,
}: {
  brand: BrandKit;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader brand={brand} />
      {children}
      <SiteFooter brand={brand} />
    </>
  );
}

function SiteHeader({ brand }: { brand: BrandKit }) {
  return (
    <header
      className="border-b"
      style={{ borderColor: 'var(--lp-color-muted, #d6d0c4)' }}
    >
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-6 py-5 md:px-12">
        <nav className="hidden gap-7 text-xs tracking-widest uppercase md:flex">
          <a href="#">New</a>
          <a href="#">Cashmere</a>
          <a href="#">Leather</a>
          <a href="#">Home</a>
          <a href="#">Sale</a>
        </nav>
        <a
          href="#"
          className="lp-display text-2xl tracking-tight"
          style={{ fontFamily: 'var(--lp-font-heading)' }}
        >
          {brand.logoText ?? brand.brandName}
        </a>
        <div className="flex items-center gap-5 text-xs tracking-widest uppercase">
          <a href="#" className="hidden md:inline">Search</a>
          <a href="#" className="hidden md:inline">Account</a>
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
      style={{ borderColor: 'var(--lp-color-muted, #d6d0c4)' }}
    >
      <div className="mx-auto grid max-w-screen-2xl gap-10 px-6 py-14 md:grid-cols-4 md:px-12">
        <div>
          <p className="lp-display mb-3 text-xl">{brand.logoText ?? brand.brandName}</p>
          <p className="lp-muted text-sm leading-relaxed">
            Factory-direct from the same workshops as Loro Piana, Prada, and Gucci.
            No retail markup, no licensing, no logos on doors.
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
            <button className="border-l px-4 text-xs tracking-widest uppercase" style={{ borderColor: 'currentColor' }}>
              Join
            </button>
          </form>
        </FooterCol>
      </div>
      <div
        className="border-t px-6 py-5 text-xs md:px-12"
        style={{ borderColor: 'var(--lp-color-muted, #d6d0c4)' }}
      >
        <div className="lp-muted mx-auto flex max-w-screen-2xl items-center justify-between">
          <span>© {new Date().getFullYear()} {brand.brandName}</span>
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
      <p className="mb-3 text-xs tracking-widest uppercase">{heading}</p>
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
