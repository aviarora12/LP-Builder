import type { LandingPageSpec } from '../lib/types';
import { themeToCss } from '../lib/theme';
import { italicBrand } from '../data/brand';
import { SiteChrome } from '../components/SiteChrome';
import { SectionRenderer } from '../components/sections/SectionRenderer';

export function LandingPageView({ spec }: { spec: LandingPageSpec }) {
  return (
    <div className="lp-surface" style={themeToCss(spec.theme)}>
      <SiteChrome brand={italicBrand}>
        {spec.sections.map((section) => (
          <SectionRenderer key={section.id} section={section} />
        ))}
      </SiteChrome>
    </div>
  );
}
