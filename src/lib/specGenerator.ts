import type { BrandKit, LandingPageSpec, PageSpec, PageType, Section } from './types';

// Mocked spec generator. Translates a (description + page type + brand kit
// + image source) input into a renderable `PageSpec`. The real agent will
// replace this with a Claude Sonnet 4.6 call; the contract is the same.

export interface SpecInputs {
  pageType: PageType;
  brandKit: BrandKit;
  description: string;            // ad copy or freeform brief
  primaryImage?: string;          // hero image URL
  supplementaryImages?: string[]; // for frame strips, etc.
  productHandles?: string[];      // optional, for grids
  audience: 'cold' | 'warm' | 'retarget';
  meta: { title: string; slug: string; description: string };
}

export function buildSpec(inputs: SpecInputs): PageSpec {
  switch (inputs.pageType) {
    case 'editorial':
      return buildEditorial(inputs);
    case 'educational':
      return buildEducational(inputs);
    case 'convert':
      return buildConvert(inputs);
    case 'revised-pdp':
      return buildRevisedPdp(inputs);
  }
}

// ---------- helpers ----------

function pickHook(description: string): string {
  // Crude heuristic: take the first short sentence.
  const sentence = description.split(/[.!?\n]/).map((s) => s.trim()).filter(Boolean)[0] ?? '';
  return sentence.slice(0, 80);
}

function pickItalicEmphasis(headline: string): string {
  // Italicize the last 1–2 words per voice rule.
  const words = headline.split(' ').filter(Boolean);
  if (words.length <= 2) return headline;
  const last = words.slice(-2).join(' ').replace(/[.!,]+$/, '');
  const trail = headline.match(/[.!,]+$/)?.[0] ?? '';
  return `${words.slice(0, -2).join(' ')} *${last}${trail}*`;
}

const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=2000&auto=format&fit=crop';

// ---------- editorial ----------

function buildEditorial({
  brandKit,
  description,
  primaryImage,
  supplementaryImages = [],
  meta,
}: SpecInputs): LandingPageSpec {
  const hook = pickHook(description) || 'A note from the workshop.';
  const headline = pickItalicEmphasis(hook);
  const heroImg = primaryImage ?? FALLBACK_IMG;
  const frame1 = supplementaryImages[0] ?? heroImg;
  const frame2 = supplementaryImages[1] ?? heroImg;
  const frame3 = supplementaryImages[2] ?? heroImg;

  const sections: Section[] = [
    {
      id: 'hero-1',
      type: 'hero',
      props: {
        edition: { left: 'Volume 01', right: brandKit.brandName },
        headline,
        metaStrip: [meta.title, brandKit.brandName],
        layout: 'editorial',
        imageUrl: heroImg,
      },
    },
    {
      id: 'ed-1',
      type: 'editorial',
      props: {
        eyebrow: '01 — A note',
        heading: 'The label is not the cost.',
        body: description,
        imageUrl: frame1,
        imagePosition: 'right',
        caption: '01 — Source frame',
      },
    },
    {
      id: 'pull-1',
      type: 'editorialPullQuote',
      props: {
        eyebrow: '— On posture',
        quote: pickItalicEmphasis(hook),
        background: 'paper',
      },
    },
    {
      id: 'frames-1',
      type: 'framePhotoGrid',
      props: {
        frames: [
          { imageUrl: frame1, label: 'The cloth', meta: 'Sourced material' },
          { imageUrl: frame2, label: 'The bench', meta: 'Workshop floor' },
          { imageUrl: frame3, label: 'The detail', meta: 'Close-crop' },
        ],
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
      id: 'closing-1',
      type: 'closingStatement',
      props: {
        eyebrow: '— No retail markup past this point —',
        headline,
        ctaLabel: 'Read the file',
        background: 'ink',
      },
    },
  ];

  return {
    version: 1,
    kind: 'landing',
    pageType: 'editorial',
    meta,
    theme: brandKit.theme,
    sections,
  };
}

// ---------- educational ----------

function buildEducational({
  brandKit,
  description,
  primaryImage,
  meta,
}: SpecInputs): LandingPageSpec {
  const hook = pickHook(description) || 'Built differently.';
  const headline = pickItalicEmphasis(hook);
  const heroImg = primaryImage ?? FALLBACK_IMG;

  const sections: Section[] = [
    {
      id: 'hero-1',
      type: 'hero',
      props: {
        eyebrow: 'Made differently',
        headline,
        subhead: description.slice(0, 200),
        ctaLabel: 'Read the file',
        layout: 'split',
        imageUrl: heroImg,
      },
    },
    {
      id: 'value-1',
      type: 'valueProps',
      props: {
        heading: 'Five reasons it works.',
        items: [
          { title: 'Audited supply chain', body: 'Factories you can name. Materials specified at the source.' },
          { title: 'No retail markup', body: 'We sell direct. The price reflects the goods, not the floor.' },
          { title: 'Transparent pricing', body: 'Every page shows the factory, the comparable retail, and ours.' },
          { title: 'Lifetime repairs', body: 'We mend what we sell. For as long as you own it.' },
          { title: 'Free returns within 30 days', body: 'Wear it once. Decide. Return shipping is on us.' },
        ],
      },
    },
    {
      id: 'specs-1',
      type: 'specsStrip',
      props: {
        background: 'bone',
        items: [
          { value: '50+', label: 'Factories' },
          { value: '14*y*', label: 'In market' },
          { value: '36*mm*', label: 'Min fiber length' },
          { value: '$0', label: 'Licensing fees' },
        ],
      },
    },
    {
      id: 'closing-1',
      type: 'closingStatement',
      props: {
        headline,
        ctaLabel: 'Shop the basics',
        background: 'ink',
      },
    },
  ];

  return {
    version: 1,
    kind: 'landing',
    pageType: 'educational',
    meta,
    theme: brandKit.theme,
    sections,
  };
}

// ---------- convert ----------

function buildConvert({
  brandKit,
  description,
  primaryImage,
  meta,
}: SpecInputs): LandingPageSpec {
  const hook = pickHook(description) || 'Half the price. Same factory.';
  const headline = pickItalicEmphasis(hook);
  const heroImg = primaryImage ?? FALLBACK_IMG;

  const sections: Section[] = [
    {
      id: 'hero-1',
      type: 'hero',
      props: {
        eyebrow: 'From $38',
        headline,
        subhead: description.slice(0, 200),
        ctaLabel: 'Shop now',
        layout: 'imageBg',
        imageUrl: heroImg,
      },
    },
    {
      id: 'comparison-1',
      type: 'comparison',
      props: {
        heading: 'Same mill. Same fiber. A third of the price.',
        usLabel: brandKit.brandName,
        themLabel: 'Elsewhere',
        rows: [
          { label: 'Mill', us: 'Audited supplier', them: 'Audited supplier' },
          { label: 'Material grade', us: 'Grade-A', them: 'Grade-A' },
          { label: 'Construction', us: 'Hand-finished', them: 'Hand-finished' },
          { label: 'Price', us: '$120', them: '$380' },
        ],
      },
    },
    {
      id: 'testimonial-1',
      type: 'testimonial',
      props: {
        quote: 'Identical to the $400 sweater in my closet. Hang tag literally says the same mill.',
        attribution: 'Marcus J.',
        role: 'Verified buyer',
      },
    },
    {
      id: 'closing-1',
      type: 'closingStatement',
      props: {
        headline,
        ctaLabel: 'Shop now',
        background: 'ink',
      },
    },
  ];

  return {
    version: 1,
    kind: 'landing',
    pageType: 'convert',
    meta,
    theme: brandKit.theme,
    sections,
  };
}

// ---------- revised PDP ----------
// Custom revised PDP without a real product entry — render a landing that
// mimics the structure but doesn't depend on `getProduct`. The full PDP
// surface needs a real catalog product; for ad-only PDP briefs we surface
// it as a landing with PDP-style sections.

function buildRevisedPdp({
  brandKit,
  description,
  primaryImage,
  meta,
}: SpecInputs): LandingPageSpec {
  const hook = pickHook(description) || 'The cashmere crew.';
  const headline = pickItalicEmphasis(hook);
  const heroImg = primaryImage ?? FALLBACK_IMG;

  const sections: Section[] = [
    {
      id: 'announce-1',
      type: 'announcementBar',
      props: {
        background: 'ink',
        items: ['Free shipping over $150', 'Free returns within 30 days', 'Made in audited factories'],
      },
    },
    {
      id: 'hero-1',
      type: 'hero',
      props: {
        eyebrow: 'Volume 01 · No. 001',
        headline,
        subhead: description.slice(0, 200),
        ctaLabel: 'Add to bag — $120',
        layout: 'split',
        imageUrl: heroImg,
      },
    },
    {
      id: 'specs-1',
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
      id: 'comparison-1',
      type: 'comparison',
      props: {
        heading: 'Same factory. Same fiber. A third of the price.',
        usLabel: brandKit.brandName,
        themLabel: 'Loro Piana',
        rows: [
          { label: 'Mill', us: 'King Deer Cashmere', them: 'King Deer Cashmere' },
          { label: 'Grade', us: 'Grade-A two-ply', them: 'Grade-A two-ply' },
          { label: 'Fiber length', us: '36mm+', them: '36mm+' },
          { label: 'Construction', us: 'Hand-linked seams', them: 'Hand-linked seams' },
          { label: 'Price', us: '$120', them: '$380' },
        ],
      },
    },
    {
      id: 'faq-1',
      type: 'faq',
      props: {
        heading: 'The skeptic\'s file.',
        items: [
          {
            q: 'Why so much cheaper?',
            a: 'No retail stores. No licensing. The fiber and construction are identical; the markup is not.',
          },
          {
            q: 'Will it pill?',
            a: 'A little surface pilling on first wear is normal. After 2–3 wears it stops. If it persists past 30 days, return it.',
          },
          {
            q: 'Returns?',
            a: 'Free, within 30 days. Try it on, sleep on it, send it back if the fit is off.',
          },
        ],
      },
    },
    {
      id: 'closing-1',
      type: 'closingStatement',
      props: {
        headline,
        ctaLabel: 'Add to bag',
        background: 'ink',
      },
    },
  ];

  return {
    version: 1,
    kind: 'landing',
    pageType: 'convert',
    meta,
    theme: brandKit.theme,
    sections,
  };
}
