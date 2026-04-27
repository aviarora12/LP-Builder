import type { ProductPageSpec } from '../../lib/types';
import { italicBrand } from '../brand';

// PDP for the cashmere crew — italic.com's hero category.
// Editorial below the fold: factory story + comparison table + FAQ.
export const cashmerePdp: ProductPageSpec = {
  version: 1,
  kind: 'product',
  meta: {
    title: 'Grade-A Cashmere Crew — Italic',
    slug: 'cashmere-crew-sweater',
    description:
      'Two-ply grade-A cashmere from the same Inner Mongolia mill that supplies Loro Piana. $120, not $380.',
  },
  theme: italicBrand.theme,
  productHandle: 'cashmere-crew-sweater',
  highlights: [
    'Grade-A two-ply cashmere · 14.5 micron, 36mm+ fiber length',
    'Knit at King Deer Cashmere — the same mill as Loro Piana',
    'Hand-linked seams (more durable than overlock)',
    'Free returns within 30 days · Lifetime repairs',
  ],
  sections: [
    {
      id: 'factory',
      type: 'factoryStory',
      props: {
        eyebrow: 'The factory',
        heading: 'Made at King Deer Cashmere, Inner Mongolia',
        body:
          'King Deer has been spinning cashmere since 1980 and supplies grade-A two-ply yarn to Loro Piana, Brunello Cucinelli, and Theory. Their goats graze the Alashan plateau, where winter temperatures of -40°C produce the longest, finest fibers in the world. Most retailers source short-fiber cashmere — pills within a season. Ours is graded by hand for length, then plied for tensile strength before knitting.',
        location: 'Alashan League, Inner Mongolia',
        imageUrl:
          'https://images.unsplash.com/photo-1567113463300-102a7eb3cb26?w=1600&auto=format&fit=crop',
      },
    },
    {
      id: 'comparison',
      type: 'comparison',
      props: {
        heading: 'Same factory. Same fiber. A third of the price.',
        subhead: 'How we benchmark against luxury labels using the same supplier.',
        usLabel: 'Italic',
        themLabel: 'Loro Piana',
        rows: [
          { label: 'Mill', us: 'King Deer Cashmere', them: 'King Deer Cashmere' },
          { label: 'Cashmere grade', us: 'Grade-A two-ply', them: 'Grade-A two-ply' },
          { label: 'Fiber length', us: '36mm+', them: '36mm+' },
          { label: 'Construction', us: 'Hand-linked seams', them: 'Hand-linked seams' },
          { label: 'Price', us: '$120', them: '$380' },
        ],
      },
    },
    {
      id: 'value-props',
      type: 'valueProps',
      props: {
        items: [
          {
            title: 'Free shipping on orders over $150',
            body: 'Standard 3-5 business day shipping in the contiguous US.',
          },
          {
            title: 'Free returns within 30 days',
            body: 'Wear it once, decide. Return shipping is on us.',
          },
          {
            title: 'Lifetime repairs',
            body: 'Snags, holes, stretched cuffs — we will mend it for the life of the garment.',
          },
        ],
      },
    },
    {
      id: 'faq',
      type: 'faq',
      props: {
        heading: 'The skeptic\'s FAQ',
        items: [
          {
            q: 'Why is this so much cheaper than Loro Piana?',
            a: 'We do not run retail stores, do not pay licensing fees, and do not advertise on celebrity faces. The fiber and the construction are identical; the markup is not.',
          },
          {
            q: 'How do I know it is really grade-A?',
            a: 'Each batch ships with the mill\'s spec sheet. You can see fiber-length and micron measurements in the order confirmation.',
          },
          {
            q: 'Will it pill?',
            a: 'Some surface pilling on first wear is normal — that is short fiber working its way out. After 2-3 wears it stops. If pilling persists past 30 days, return it; that is not what grade-A should do.',
          },
        ],
      },
    },
  ],
  relatedHandles: ['cashmere-throw', 'merino-wool-tee', 'oxford-cloth-shirt'],
};
