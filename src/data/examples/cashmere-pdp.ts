import type { ProductPageSpec } from '../../lib/types';
import { italicBrand } from '../brand';

// Revised PDP for the cashmere crew, structured per /docs/skills/pdp-page.md.
// Buy page first, editorial second. Sentence case. No exclamations. The
// ad-derived hook ("Same factory, half the price") drives the detail story.
export const cashmerePdp: ProductPageSpec = {
  version: 1,
  kind: 'product',
  meta: {
    title: 'The cashmere crew — Italic',
    slug: 'cashmere-crew',
    description:
      'Grade-A two-ply cashmere, knit at the same Inner Mongolia mill that supplies Loro Piana. $120, $380 elsewhere.',
  },
  theme: italicBrand.theme,
  productHandle: 'cashmere-crew-sweater',
  highlights: [
    'Grade-A two-ply, 14.5 micron · 36mm+ fiber length',
    'Knit at King Deer Cashmere — same mill as Loro Piana',
    'Hand-linked seams. More durable than overlock.',
    'Free returns within 30 days · Lifetime repairs',
  ],
  sections: [
    {
      id: 'announcement',
      type: 'announcementBar',
      props: {
        background: 'ink',
        items: [
          'Free shipping over $150',
          'Free returns within 30 days',
          'Knit in Inner Mongolia',
        ],
      },
    },
    {
      id: 'crumbs',
      type: 'breadcrumb',
      props: {
        crumbs: [
          { label: 'Shop', href: '#' },
          { label: 'Knitwear', href: '#' },
          { label: 'Cashmere', href: '#' },
          { label: 'The cashmere crew' },
        ],
      },
    },
    {
      id: 'factory',
      type: 'factoryStory',
      props: {
        eyebrow: '— On the mill',
        heading: 'King Deer Cashmere · Inner Mongolia',
        body:
          'King Deer has been spinning cashmere since 1980. They supply grade-A two-ply yarn to Loro Piana, Brunello Cucinelli, and Theory. Their goats graze the Alashan plateau, where winter temperatures of -40°C produce the longest, finest fibers in the world.\n\nMost retailers source short-fiber cashmere — the kind that pills within a season. Ours is graded by hand for length, then plied for tensile strength before knitting. Same yarn, fewer middlemen.',
        location: 'Alashan League, Inner Mongolia',
        imageUrl:
          'https://images.unsplash.com/photo-1567113463300-102a7eb3cb26?w=1600&auto=format&fit=crop',
      },
    },
    {
      id: 'specs',
      type: 'specsStrip',
      props: {
        background: 'ink',
        items: [
          { value: '14.5*µ*', label: 'Fiber diameter' },
          { value: '36*mm*', label: 'Min fiber length' },
          { value: '2-ply', label: 'Construction' },
          { value: '$380', label: 'Elsewhere' },
        ],
      },
    },
    {
      id: 'comparison',
      type: 'comparison',
      props: {
        heading: 'Same mill. Same fiber. A third of the price.',
        subhead: 'The benchmark is the label most often credited with the world\'s best cashmere.',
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
      id: 'care',
      type: 'careSteps',
      props: {
        eyebrow: '— Care',
        heading: 'Make it last.',
        steps: [
          { label: 'Wash by hand', body: 'Cold water, wool detergent. Never wring.' },
          { label: 'Lay flat', body: 'Reshape on a towel. Air-dry away from sun.' },
          { label: 'Steam, do not iron', body: 'Heat relaxes the fiber and revives loft.' },
          { label: 'Send it back', body: 'Snags and stretched cuffs — we mend for life.' },
        ],
      },
    },
    {
      id: 'value-props',
      type: 'valueProps',
      props: {
        items: [
          {
            title: 'Free shipping over $150',
            body: 'Standard 3–5 business day shipping in the contiguous US.',
          },
          {
            title: 'Free returns within 30 days',
            body: 'Wear it once. Decide. Return shipping is on us.',
          },
          {
            title: 'Lifetime repairs',
            body: 'Snags, holes, stretched cuffs — we mend for the life of the garment.',
          },
        ],
      },
    },
    {
      id: 'faq',
      type: 'faq',
      props: {
        heading: 'The skeptic\'s file.',
        items: [
          {
            q: 'Why so much cheaper than Loro Piana?',
            a: 'No retail stores. No licensing. No celebrity face on the door. The fiber and construction are identical; the markup is not.',
          },
          {
            q: 'How do I know it is really grade-A?',
            a: 'Each batch ships with the mill\'s spec sheet. Fiber length and micron readings are in the order confirmation.',
          },
          {
            q: 'Will it pill?',
            a: 'A little surface pilling on first wear is normal — that is short fiber working its way out. After 2–3 wears it stops. If it persists past 30 days, return it; that is not what grade-A should do.',
          },
          {
            q: 'What if I size wrong?',
            a: 'Free returns within 30 days. Try it on, sleep on it, send it back if the fit is off.',
          },
          {
            q: 'Moths?',
            a: 'Cedar block in the closet, cold-storage in summer. Or send it to us between September and April; we keep it for you.',
          },
        ],
      },
    },
  ],
  relatedHandles: ['cashmere-throw', 'merino-wool-tee', 'oxford-cloth-shirt'],
};
