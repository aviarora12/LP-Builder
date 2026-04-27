import type { PageSpec } from '../../lib/types';
import { rivieraCollection } from './riviera-collection';
import { cashmerePdp } from './cashmere-pdp';
import { factoryDirectLp } from './factory-direct-lp';
import { restockEmail } from './restock-email';

export interface Example {
  id: string;
  spec: PageSpec;
  surfaceLabel: 'Editorial' | 'Collection' | 'Revised PDP' | 'Email';
  thumbnailUrl: string;
  // The brief / Slack-style request that produced this output.
  promptOrigin: string;
  // The page-type recommendation surfaced in the brief, per brief-generation.md.
  pageTypeNote?: string;
}

export const examples: Example[] = [
  {
    id: 'factory-direct-lp',
    spec: factoryDirectLp,
    surfaceLabel: 'Editorial',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1200&auto=format&fit=crop',
    promptOrigin:
      '"build a landing page for the new ad: same factory, half the price. cold audience, mood-first."',
    pageTypeNote:
      'Cold + lifestyle hook → editorial. Past educational pages on this hook averaged 1.8% CVR vs 3.4% for editorial.',
  },
  {
    id: 'riviera-collection',
    spec: rivieraCollection,
    surfaceLabel: 'Collection',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?w=1200&auto=format&fit=crop',
    promptOrigin:
      '"riviera collection, summer 26 — lead with the towel and the trunk, keep linen mid-list, leather at the bottom."',
  },
  {
    id: 'cashmere-pdp',
    spec: cashmerePdp,
    surfaceLabel: 'Revised PDP',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&auto=format&fit=crop',
    promptOrigin:
      '"draft a revised PDP for the cashmere crew — pull the King Deer factory note, comparison vs Loro Piana, skeptic FAQ, the sand colorway."',
    pageTypeNote: 'Warm/retarget + price hook → revised-pdp.',
  },
  {
    id: 'cashmere-restock-email',
    spec: restockEmail,
    surfaceLabel: 'Email',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1573496773905-f5b17e717f05?w=1200&auto=format&fit=crop',
    promptOrigin:
      '"the cashmere crew is back. send the list. cross-sell with throw, tee, oxford."',
  },
];

export const examplesById = new Map(examples.map((e) => [e.id, e]));
