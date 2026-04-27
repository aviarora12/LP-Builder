import type { PageSpec } from '../../lib/types';
import { rivieraCollection } from './riviera-collection';
import { cashmerePdp } from './cashmere-pdp';
import { factoryDirectLp } from './factory-direct-lp';
import { restockEmail } from './restock-email';

export interface Example {
  id: string;
  spec: PageSpec;
  // Display metadata for the gallery.
  surfaceLabel: 'Landing page' | 'Collection page' | 'Product page' | 'Email';
  thumbnailUrl: string;
  promptOrigin: string; // The Slack-style request that would have produced this
}

export const examples: Example[] = [
  {
    id: 'riviera-collection',
    spec: rivieraCollection,
    surfaceLabel: 'Collection page',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?w=1200&auto=format&fit=crop',
    promptOrigin:
      '"can we do a new one for this which is: offline towel, then helm and oar, then riviera. then keep riviera collection as is but add offline towel in and helm and oar (helm and oar closer to the bottom)"',
  },
  {
    id: 'cashmere-pdp',
    spec: cashmerePdp,
    surfaceLabel: 'Product page',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&auto=format&fit=crop',
    promptOrigin:
      '"draft a PDP for the cashmere crew — pull the factory note from notion, include a comparison table vs loro piana, and add the standard skeptic FAQ"',
  },
  {
    id: 'factory-direct-lp',
    spec: factoryDirectLp,
    surfaceLabel: 'Landing page',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1200&auto=format&fit=crop',
    promptOrigin:
      '"build a landing page for the new ad: \'same factory, half the price\' — five reasons format, point to the core five, close with the starter bundle"',
  },
  {
    id: 'cashmere-restock-email',
    spec: restockEmail,
    surfaceLabel: 'Email',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1573496773905-f5b17e717f05?w=1200&auto=format&fit=crop',
    promptOrigin:
      '"the cashmere crew is back in stock — send the list. include cross-sell row with throw, tee, oxford"',
  },
];

export const examplesById = new Map(examples.map((e) => [e.id, e]));
