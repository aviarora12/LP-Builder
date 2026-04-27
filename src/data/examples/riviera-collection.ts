import type { CollectionPageSpec } from '../../lib/types';
import { italicBrand } from '../brand';

// From the Slack thread: "offline towel, then helm and oar, then riviera —
// keep riviera collection as is but add offline towel in and helm and oar
// (helm and oar closer to the bottom)". This is the exact agent prompt
// translated into a CollectionPageSpec.
export const rivieraCollection: CollectionPageSpec = {
  version: 1,
  kind: 'collection',
  meta: {
    title: 'Riviera',
    slug: 'riviera',
    description: 'Linen, swim, and the long lunch. Built for the Mediterranean shoulder season.',
  },
  theme: italicBrand.theme,
  hero: {
    eyebrow: 'Summer 2026',
    headline: 'Riviera',
    subhead:
      'Cut for ninety-degree afternoons and the long lunch that follows. Linen, swim, and a few things to throw over your shoulders when the wind picks up.',
    imageUrl:
      'https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?w=2000&auto=format&fit=crop',
  },
  // Order from the Slack request
  productHandles: [
    'offline-towel',
    'helm-and-oar-trunk',
    'riviera-linen-shirt',
    'mulberry-silk-shirt',
    'cashmere-throw',
    'italian-leather-tote',
    'leather-card-holder',
  ],
  sections: [
    {
      id: 'editorial-1',
      type: 'editorial',
      props: {
        heading: 'Notes from the workshop',
        body:
          'The linen is woven in Biella by Solbiati, the same mill that supplies Brunello Cucinelli and Loro Piana. The swim trunk is cut in Mallorca alongside La Perla. The towel is from Denizli, the Turkish town that produces most of the world\'s premium hospitality bath linen. None of this is unusual — it is what we have always done. We just price it accordingly.',
      },
    },
  ],
};
