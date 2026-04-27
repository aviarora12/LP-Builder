import type { LandingPageSpec } from '../lib/types';
import { themeToCss } from '../lib/theme';
import { italicBrand } from '../data/brand';
import { SiteChrome } from '../components/SiteChrome';
import { SectionRenderer } from '../components/sections/SectionRenderer';

// Editorial pages get the mix-blend-mode: difference nav per editorial-page.md.
// Educational / convert pages get the standard sticky nav.
export function LandingPageView({ spec }: { spec: LandingPageSpec }) {
  const variant = spec.pageType === 'editorial' ? 'editorial' : 'default';
  return (
    <div className="lp-surface" style={themeToCss(spec.theme)}>
      <SiteChrome brand={italicBrand} variant={variant}>
        {spec.sections.map((section) => (
          <SectionRenderer key={section.id} section={section} />
        ))}
      </SiteChrome>
    </div>
  );
}
