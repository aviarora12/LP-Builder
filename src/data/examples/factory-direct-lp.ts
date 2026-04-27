import type { LandingPageSpec } from '../../lib/types';
import { italicEditorialBrand } from '../brand';

// Editorial landing page — full structure per /docs/skills/editorial-page.md.
// Hero (full-bleed, no CTA) → editorial 1 → pull-quote → frame grid →
// editorial 2 → specs strip → editorial 3 → shop module → closing.
export const factoryDirectLp: LandingPageSpec = {
  version: 1,
  kind: 'landing',
  pageType: 'editorial',
  meta: {
    title: 'Same factory. Half the price.',
    slug: 'same-factory-half-the-price',
    description:
      'Loro Piana, Prada, Gucci — the factories you do not see on the label. We use the same ones, then sell direct.',
  },
  theme: italicEditorialBrand.theme,
  sections: [
    {
      id: 'hero-1',
      type: 'hero',
      props: {
        edition: { left: 'Volume 01 · The factory file', right: 'Made everywhere' },
        headline: 'same factory. *half the price.*',
        metaStrip: ['The cashmere crew', 'Inner Mongolia', '$120'],
        layout: 'editorial',
        imageUrl:
          'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=2000&auto=format&fit=crop',
      },
    },
    {
      id: 'ed-1',
      type: 'editorial',
      props: {
        eyebrow: '01 — A note on the markup',
        heading: 'The label is not the cost.',
        body:
          'A grade-A two-ply cashmere sweater costs about $80 to make. Loro Piana sells it for $1,500. Brunello Cucinelli sells it for $2,400. We sell ours for $120.\n\nThe difference is not the cashmere. It is the storefront on Madison, the page in Vogue, and the licensing fee on the door.',
        imageUrl:
          'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1400&auto=format&fit=crop',
        imagePosition: 'right',
        caption: '03 — Inner Mongolia',
      },
    },
    {
      id: 'pull-1',
      type: 'editorialPullQuote',
      props: {
        eyebrow: '— On the markup',
        quote: 'You are not paying for the *fiber.* You are paying for the floor.',
        background: 'paper',
      },
    },
    {
      id: 'frames-1',
      type: 'framePhotoGrid',
      props: {
        frames: [
          {
            imageUrl:
              'https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=1400&auto=format&fit=crop',
            label: 'The mill',
            meta: 'King Deer · Inner Mongolia',
          },
          {
            imageUrl:
              'https://images.unsplash.com/photo-1582897085656-c636d006a246?w=1400&auto=format&fit=crop',
            label: 'The bench',
            meta: 'Le Marche · 1936',
          },
          {
            imageUrl:
              'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1400&auto=format&fit=crop',
            label: 'The loom',
            meta: 'Kaihara · Hiroshima',
          },
        ],
      },
    },
    {
      id: 'ed-2',
      type: 'editorial',
      props: {
        eyebrow: '02 — On the supply chain',
        heading: 'Fifty factories. Same labels you trust.',
        body:
          'We work with fifty audited factories that already produce for the labels you trust. No middlemen, no mystery. Materials specified at the source, never substituted.\n\nEvery product page lists the factory, the comparable retail, and our price. Skepticism welcome.',
        imageUrl:
          'https://images.unsplash.com/photo-1542272604-787c3835535d?w=1400&auto=format&fit=crop',
        imagePosition: 'left',
        caption: '04 — 13.5oz selvedge',
      },
    },
    {
      id: 'specs-1',
      type: 'specsStrip',
      props: {
        background: 'bone',
        items: [
          { value: '50+', label: 'Audited factories' },
          { value: '8–12*×*', label: 'Typical luxury markup' },
          { value: '2–3*×*', label: 'Ours' },
          { value: '$0', label: 'Licensing fees' },
        ],
      },
    },
    {
      id: 'ed-3',
      type: 'editorial',
      props: {
        heading: 'Same cotton. No middlemen. Same hand.',
        body: '',
      },
    },
    {
      id: 'grid-1',
      type: 'productGrid',
      props: {
        eyebrow: 'The core five',
        heading: 'Start here.',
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
        heading: 'The starter bundle.',
        subhead: 'A cashmere crew, a merino tee, and a pair of selvedge denim.',
        ctaLabel: 'Build the bundle',
        productHandles: ['cashmere-crew-sweater', 'merino-wool-tee', 'japanese-selvedge-denim'],
      },
    },
    {
      id: 'closing-1',
      type: 'closingStatement',
      props: {
        eyebrow: '— No retail markup past this point —',
        headline: 'Same factory. *Half the price.*',
        ctaLabel: 'Read the file',
        ctaTarget: '/p/same-factory-half-the-price',
        background: 'ink',
      },
    },
  ],
};
