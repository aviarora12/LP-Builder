import type { CollectionPageSpec } from '../../lib/types';
import { italicEditorialBrand } from '../brand';

// Riviera collection — leans editorial. Bone background, mood-first hero,
// pull quote and frame grid before the product wall.
export const rivieraCollection: CollectionPageSpec = {
  version: 1,
  kind: 'collection',
  meta: {
    title: 'Riviera',
    slug: 'riviera',
    description:
      'Linen, swim, and the long lunch. Cut for the Mediterranean shoulder season.',
  },
  theme: italicEditorialBrand.theme,
  hero: {
    eyebrow: 'Volume 02 · Summer 26',
    headline: 'Riviera, *at last.*',
    subhead:
      'Cut for ninety-degree afternoons and the long lunch that follows. Linen, swim, and a few things to throw over your shoulders when the wind picks up.',
    imageUrl:
      'https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?w=2000&auto=format&fit=crop',
  },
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
      id: 'pull-1',
      type: 'editorialPullQuote',
      props: {
        eyebrow: '— On the season',
        quote: 'A polite *do not disturb* the size of a beach blanket.',
        background: 'paper',
      },
    },
    {
      id: 'frames',
      type: 'framePhotoGrid',
      props: {
        frames: [
          {
            imageUrl:
              'https://images.unsplash.com/photo-1502780402662-acc01917cf6f?w=1400&auto=format&fit=crop',
            label: 'The cloth',
            meta: 'Solbiati linen · Biella',
          },
          {
            imageUrl:
              'https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=1400&auto=format&fit=crop',
            label: 'The cut',
            meta: 'Mallorca · 6.5" inseam',
          },
          {
            imageUrl:
              'https://images.unsplash.com/photo-1496762096345-12bb0e1bb6f0?w=1400&auto=format&fit=crop',
            label: 'The afternoon',
            meta: 'Sayulita · 4:12 PM',
          },
        ],
      },
    },
    {
      id: 'editorial',
      type: 'editorial',
      props: {
        eyebrow: '01 — Notes from the workshop',
        heading: 'A short list of the people we work with.',
        body:
          'The linen is woven in Biella by Solbiati — the same mill that supplies Brunello Cucinelli and Loro Piana. The swim trunk is cut in Mallorca alongside La Perla. The towel is from Denizli, the Turkish town that produces most of the world\'s premium hospitality bath linen.\n\nNone of this is unusual. It is what we have always done. We just price it accordingly.',
        imageUrl:
          'https://images.unsplash.com/photo-1502786129293-79981df4e689?w=1400&auto=format&fit=crop',
        imagePosition: 'right',
        caption: '02 — Solbiati floor, Biella',
      },
    },
  ],
};
