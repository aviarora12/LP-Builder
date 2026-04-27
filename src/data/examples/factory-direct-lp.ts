import type { LandingPageSpec } from '../../lib/types';
import { italicBrand } from '../brand';

// "5 reasons" style ad landing page — the use case Avi flagged as Gem Pages
// territory. Single hook from the ad ("Same factory, half the price"),
// followed by proof, products, testimonial, bundle close.
export const factoryDirectLp: LandingPageSpec = {
  version: 1,
  kind: 'landing',
  meta: {
    title: 'Same factory. Half the price.',
    slug: 'same-factory-half-the-price',
    description:
      'The luxury brands you know are made in factories you do not. We use the same ones, then sell direct.',
  },
  theme: italicBrand.theme,
  sections: [
    {
      id: 'hero-1',
      type: 'hero',
      props: {
        eyebrow: 'Direct from the source',
        headline: 'Same factory. Half the price.',
        subhead:
          'Loro Piana, Prada, Gucci — all use third-party factories. We use the same ones. Then we ship direct, with no markup for the logo on the door.',
        ctaLabel: 'Shop the basics',
        ctaTarget: 'cashmere-crew-sweater',
        layout: 'split',
        imageUrl:
          'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1600&auto=format&fit=crop',
      },
    },
    {
      id: 'value-1',
      type: 'valueProps',
      props: {
        heading: 'Five reasons it works',
        items: [
          {
            title: '1. Audited factories',
            body: 'We work with 50+ factories that already produce for the labels you trust. No middlemen, no mystery.',
          },
          {
            title: '2. Same materials',
            body: 'Grade-A cashmere from King Deer. Solbiati linen. Kaihara denim. Materials specified at the source — never substituted.',
          },
          {
            title: '3. No retail markup',
            body: 'Most luxury goods are marked up 8-12x. We ship factory-direct, so you pay 2-3x — the cost of running a business, not a brand story.',
          },
          {
            title: '4. Transparent pricing',
            body: 'Every product page shows the factory, the comparable retail price, and ours. Skepticism welcome.',
          },
          {
            title: '5. Lifetime repairs',
            body: 'We will mend, reweave, or resole anything we sell, for as long as you own it.',
          },
        ],
      },
    },
    {
      id: 'grid-1',
      type: 'productGrid',
      props: {
        eyebrow: 'Start here',
        heading: 'The core five',
        productHandles: [
          'cashmere-crew-sweater',
          'italian-leather-tote',
          'japanese-selvedge-denim',
          'merino-wool-tee',
          'oxford-cloth-shirt',
        ],
        columns: 3,
      },
    },
    {
      id: 'testimonial-1',
      type: 'testimonial',
      props: {
        quote:
          'I bought the cashmere crew expecting a downgrade. It is identical to the $400 sweater in my closet. The hang tag literally says the same mill.',
        attribution: 'Marcus J.',
        role: 'Verified buyer',
      },
    },
    {
      id: 'bundle-1',
      type: 'bundleCTA',
      props: {
        heading: 'The starter bundle',
        subhead: 'A cashmere crew, a merino tee, and a pair of selvedge denim. Save $40.',
        ctaLabel: 'Build the bundle',
        productHandles: ['cashmere-crew-sweater', 'merino-wool-tee', 'japanese-selvedge-denim'],
      },
    },
  ],
};
