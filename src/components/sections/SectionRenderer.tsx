import type { Section } from '../../lib/types';
import { Hero } from './Hero';
import { ProductGrid } from './ProductGrid';
import { Feature } from './Feature';
import { Testimonial } from './Testimonial';
import { BundleCTA } from './BundleCTA';
import { ValueProps } from './ValueProps';
import { FactoryStory } from './FactoryStory';
import { Comparison } from './Comparison';
import { Faq } from './Faq';
import { Editorial } from './Editorial';
import { AnnouncementBar } from './AnnouncementBar';
import { Breadcrumb } from './Breadcrumb';
import { EditorialPullQuote } from './EditorialPullQuote';
import { FramePhotoGrid } from './FramePhotoGrid';
import { SpecsStrip } from './SpecsStrip';
import { ClosingStatement } from './ClosingStatement';
import { CareSteps } from './CareSteps';

// Single dispatch point — adding a new section type means
// (1) update src/lib/types.ts, (2) build the component, (3) add a case here.
export function SectionRenderer({ section }: { section: Section }) {
  switch (section.type) {
    case 'announcementBar': return <AnnouncementBar section={section} />;
    case 'breadcrumb': return <Breadcrumb section={section} />;
    case 'hero': return <Hero section={section} />;
    case 'productGrid': return <ProductGrid section={section} />;
    case 'feature': return <Feature section={section} />;
    case 'testimonial': return <Testimonial section={section} />;
    case 'bundleCTA': return <BundleCTA section={section} />;
    case 'valueProps': return <ValueProps section={section} />;
    case 'factoryStory': return <FactoryStory section={section} />;
    case 'comparison': return <Comparison section={section} />;
    case 'faq': return <Faq section={section} />;
    case 'editorial': return <Editorial section={section} />;
    case 'editorialPullQuote': return <EditorialPullQuote section={section} />;
    case 'framePhotoGrid': return <FramePhotoGrid section={section} />;
    case 'specsStrip': return <SpecsStrip section={section} />;
    case 'closingStatement': return <ClosingStatement section={section} />;
    case 'careSteps': return <CareSteps section={section} />;
  }
}
