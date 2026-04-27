import type { PageSpec, PageType } from '../lib/types';
import { factoryDirectLp } from './examples/factory-direct-lp';
import { cashmerePdp } from './examples/cashmere-pdp';
import { rivieraCollection } from './examples/riviera-collection';
import { restockEmail } from './examples/restock-email';

// Mock briefs that simulate what the agent would produce.
// One brief per example, keyed by ad id. Click an ad in the upload screen
// → land on the brief → approve → page generates from `spec`.

export type HookAngle =
  | 'functional'
  | 'lifestyle'
  | 'price'
  | 'social-proof'
  | 'aesthetic';

export interface AdCreative {
  id: string;
  fileName: string;
  fileType: 'video' | 'image' | 'carousel';
  thumbnailUrl: string;
  duration?: string;
  primaryText: string;
  headline: string;
  cta: string;
  uploadedAt: string;
}

export interface BriefRead {
  hookAngle: HookAngle;
  tone: string[];
  primaryProduct: string;
  audience: 'cold' | 'warm' | 'retarget';
  detectedHooks: string[];
  rationale: string;
}

export interface PageTypeOption {
  type: PageType;
  cvrIfTried: number | null; // 0–1
  recommended: boolean;
  rationale?: string;
}

export interface OpenQuestion {
  question: string;
  options: string[];
  defaultIndex: number;
}

export interface Brief {
  id: string;            // brf_xxx
  adId: string;
  status: 'draft' | 'approved' | 'pending-export' | 'shipped';
  ad: AdCreative;
  read: BriefRead;
  pageType: PageType;
  pageTypeRationale: string;
  alternatives: PageTypeOption[];
  visualDirection: {
    palette: string[];
    paletteSource: string;
  };
  hero: {
    eyebrow: string;
    headline: string;       // supports *italic* markers
    subhead?: string;
    cta?: string;
  };
  openQuestion: OpenQuestion | null;
  spec: PageSpec;
  surfaceLabel: 'Editorial' | 'Revised PDP' | 'Collection' | 'Email';
}

const FACTORY_DIRECT_BRIEF: Brief = {
  id: 'brf_8f3kx9',
  adId: 'ad_capri_warmtone',
  status: 'draft',
  ad: {
    id: 'ad_capri_warmtone',
    fileName: 'capri_warmtone_v3.mp4',
    fileType: 'video',
    duration: '0:18',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1200&auto=format&fit=crop',
    primaryText:
      'Loro Piana, Prada, Gucci — the factories you do not see on the label. Same yarn. Half the price. Italic.',
    headline: 'Same factory. Half the price.',
    cta: 'Shop Italic',
    uploadedAt: '2 minutes ago',
  },
  read: {
    hookAngle: 'lifestyle',
    tone: ['warm', 'confident', 'factory-direct'],
    primaryProduct: 'cashmere-crew-sweater',
    audience: 'cold',
    detectedHooks: [
      'Same factory as luxury labels',
      'Half the price',
      'Inner Mongolia provenance',
    ],
    rationale:
      'Lead frame is a workshop interior, not the product. Copy emphasizes posture over benefit. Reads as cold-audience editorial, not convert.',
  },
  pageType: 'editorial',
  pageTypeRationale:
    'Cold audience + lifestyle hook usually = editorial. Italic\'s last 3 educational towel pages averaged 1.8% CVR vs 3.4% for editorial — recommending editorial.',
  alternatives: [
    { type: 'editorial', cvrIfTried: 0.034, recommended: true },
    { type: 'educational', cvrIfTried: 0.018, recommended: false },
    { type: 'convert', cvrIfTried: 0.022, recommended: false, rationale: 'Audience is cold; convert needs warm.' },
    { type: 'revised-pdp', cvrIfTried: null, recommended: false, rationale: 'No catalog PDP yet for the bundle hero.' },
  ],
  visualDirection: {
    palette: ['#EFE8DA', '#1A1611', '#1B2640', '#C9B898', '#A89578'],
    paletteSource: 'Sampled from frames 0:02, 0:08, 0:13',
  },
  hero: {
    eyebrow: 'Volume 01 · The factory file',
    headline: 'same factory. *half the price.*',
    subhead: 'Inner Mongolia · $120',
    cta: 'Read the file',
  },
  openQuestion: {
    question:
      'The ad emphasizes both provenance (Inner Mongolia) and price ($120 vs $380). I led with provenance since cold-audience editorial wins on the why-not-the-deal — but the price gap is also strong. Want to flip?',
    options: ['Lead with provenance (recommended)', 'Lead with price', 'Run both — split-test'],
    defaultIndex: 0,
  },
  spec: factoryDirectLp,
  surfaceLabel: 'Editorial',
};

const CASHMERE_PDP_BRIEF: Brief = {
  id: 'brf_2d7lm4',
  adId: 'ad_cashmere_warm',
  status: 'draft',
  ad: {
    id: 'ad_cashmere_warm',
    fileName: 'cashmere_warm_v2.jpg',
    fileType: 'image',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&auto=format&fit=crop',
    primaryText:
      'Grade-A two-ply. Same Inner Mongolia mill as Loro Piana. $120, $380 elsewhere.',
    headline: 'The cashmere crew.',
    cta: 'Add to bag',
    uploadedAt: '15 minutes ago',
  },
  read: {
    hookAngle: 'price',
    tone: ['direct', 'confident', 'understated'],
    primaryProduct: 'cashmere-crew-sweater',
    audience: 'retarget',
    detectedHooks: ['Same mill as Loro Piana', 'Price gap $120 vs $380', 'Grade-A two-ply'],
    rationale:
      'Tight crop on the product. Price-anchored copy. Audience is retarget (warm pixel from past PDP visits).',
  },
  pageType: 'revised-pdp',
  pageTypeRationale:
    'Retarget + price hook → revised-pdp. Existing PDP control runs at 1.6%. Revised PDP target: 2.0%+.',
  alternatives: [
    { type: 'revised-pdp', cvrIfTried: 0.022, recommended: true },
    { type: 'convert', cvrIfTried: 0.019, recommended: false },
    { type: 'editorial', cvrIfTried: 0.014, recommended: false, rationale: 'Editorial dilutes price anchor on retarget.' },
    { type: 'educational', cvrIfTried: 0.011, recommended: false },
  ],
  visualDirection: {
    palette: ['#F5F0E4', '#1A1611', '#6B6358', '#B8AE9C', '#1B2640'],
    paletteSource: 'Sampled from primary frame',
  },
  hero: {
    eyebrow: 'Volume 01 · No. 001 · Inner Mongolia',
    headline: 'The cashmere crew.',
    subhead: '$120. $380 elsewhere.',
    cta: 'Add to bag',
  },
  openQuestion: null,
  spec: cashmerePdp,
  surfaceLabel: 'Revised PDP',
};

const RIVIERA_BRIEF: Brief = {
  id: 'brf_9k1pr3',
  adId: 'ad_riviera_summer',
  status: 'draft',
  ad: {
    id: 'ad_riviera_summer',
    fileName: 'riviera_summer_v1.mp4',
    fileType: 'video',
    duration: '0:24',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?w=1200&auto=format&fit=crop',
    primaryText:
      'Linen, swim, and the long lunch. Riviera, summer 26. From Italic.',
    headline: 'Riviera, at last.',
    cta: 'Shop the collection',
    uploadedAt: '1 hour ago',
  },
  read: {
    hookAngle: 'aesthetic',
    tone: ['warm', 'editorial', 'cinematic'],
    primaryProduct: 'riviera-linen-shirt',
    audience: 'cold',
    detectedHooks: ['Mediterranean shoulder season', 'Linen + swim', 'Long lunch'],
    rationale:
      'Mood-first cinematography. No product callouts in first 0:08. This is a lookbook ad, not a sale ad.',
  },
  pageType: 'editorial',
  pageTypeRationale:
    'Aesthetic hook + cold + multi-product → editorial collection. Lookbook ads underperform on educational pages.',
  alternatives: [
    { type: 'editorial', cvrIfTried: 0.031, recommended: true },
    { type: 'educational', cvrIfTried: 0.012, recommended: false },
    { type: 'revised-pdp', cvrIfTried: null, recommended: false, rationale: 'Multi-SKU ad — PDP forces a single product pick.' },
    { type: 'convert', cvrIfTried: 0.015, recommended: false },
  ],
  visualDirection: {
    palette: ['#EFE8DA', '#C9B898', '#6F8B9F', '#A89578', '#1A1611'],
    paletteSource: 'Sampled from frames 0:04, 0:11, 0:19',
  },
  hero: {
    eyebrow: 'Volume 02 · Summer 26',
    headline: 'Riviera, *at last.*',
    cta: 'Shop the collection',
  },
  openQuestion: {
    question:
      'The ad shows seven products but the linen shirt and swim trunk are on screen longest. Lead the wall with those two, or with the towel (your top-CVR product)?',
    options: ['Lead with linen + trunk (matches ad)', 'Lead with towel (best CVR)', 'A/B both orders'],
    defaultIndex: 0,
  },
  spec: rivieraCollection,
  surfaceLabel: 'Collection',
};

const RESTOCK_BRIEF: Brief = {
  id: 'brf_4n8qz6',
  adId: 'ad_restock_email',
  status: 'draft',
  ad: {
    id: 'ad_restock_email',
    fileName: 'cashmere_restock.png',
    fileType: 'image',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1573496773905-f5b17e717f05?w=1200&auto=format&fit=crop',
    primaryText:
      'The cashmere is back. All five colors restocked. Notify-list head start.',
    headline: 'Back in stock.',
    cta: 'Shop the crew',
    uploadedAt: '4 hours ago',
  },
  read: {
    hookAngle: 'social-proof',
    tone: ['direct', 'unhurried'],
    primaryProduct: 'cashmere-crew-sweater',
    audience: 'warm',
    detectedHooks: ['Restock', 'Notify list head start', 'Five colorways'],
    rationale: 'Email-format brief. Notify-list audience is warm.',
  },
  pageType: 'convert',
  pageTypeRationale: 'Restock to a warm list — email surface, convert framing.',
  alternatives: [
    { type: 'convert', cvrIfTried: 0.082, recommended: true },
    { type: 'editorial', cvrIfTried: 0.041, recommended: false },
    { type: 'revised-pdp', cvrIfTried: null, recommended: false },
    { type: 'educational', cvrIfTried: 0.028, recommended: false },
  ],
  visualDirection: {
    palette: ['#F5F0E4', '#1A1611', '#6B6358', '#B8AE9C', '#1B2640'],
    paletteSource: 'Sampled from primary frame',
  },
  hero: {
    eyebrow: 'Notify list · 1,400 units',
    headline: 'Back in stock.',
    subhead: 'The cashmere crew, restocked in all five colorways.',
    cta: 'Shop the crew',
  },
  openQuestion: null,
  spec: restockEmail,
  surfaceLabel: 'Email',
};

export const briefs: Brief[] = [
  FACTORY_DIRECT_BRIEF,
  CASHMERE_PDP_BRIEF,
  RIVIERA_BRIEF,
  RESTOCK_BRIEF,
];

export const briefsById = new Map(briefs.map((b) => [b.id, b]));
export const briefsByAdId = new Map(briefs.map((b) => [b.adId, b]));

export const recentAds: AdCreative[] = briefs.map((b) => b.ad);

// Friendly labels for surfacing in the UI.
export const PAGE_TYPE_LABELS: Record<PageType, string> = {
  editorial: 'Editorial',
  educational: 'Educational',
  convert: 'Convert',
  'revised-pdp': 'Revised PDP',
};
