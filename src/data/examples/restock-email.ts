import type { EmailSpec } from '../../lib/types';
import { italicBrand } from '../brand';

// Klaviyo-style restock notification email. Output the agent would draft
// in response to "the cashmere crew is back in stock — send the list".
export const restockEmail: EmailSpec = {
  version: 1,
  kind: 'email',
  meta: {
    title: 'Cashmere crew restock email',
    slug: 'cashmere-crew-restock',
    description: 'Klaviyo email — back-in-stock notification for grade-A cashmere crew.',
  },
  theme: italicBrand.theme,
  preheader: 'The grade-A two-ply, back in all five colors. While they last.',
  fromName: 'Italic',
  subject: 'The cashmere is back.',
  blocks: [
    { type: 'header', brandText: 'Italic' },
    {
      type: 'hero',
      headline: 'Back in stock.',
      subhead:
        'The grade-A two-ply cashmere crew, restocked in all five colorways. Same mill as Loro Piana — we sell out fast.',
      imageUrl:
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&auto=format&fit=crop',
      ctaLabel: 'Shop the crew',
      ctaTarget: 'cashmere-crew-sweater',
    },
    {
      type: 'text',
      body:
        'You signed up for a notification when this came back. Here it is. We restocked 1,400 units across five colors; the navy and oat usually go in the first 48 hours, so we wanted to give the list a head start before we run paid traffic.',
    },
    { type: 'divider' },
    {
      type: 'productRow',
      heading: 'You might also like',
      productHandles: ['cashmere-throw', 'merino-wool-tee', 'oxford-cloth-shirt'],
    },
    {
      type: 'cta',
      label: 'Shop new arrivals',
      target: '/collections/new',
    },
    {
      type: 'footer',
      address: 'Italic · 600 California St, San Francisco, CA 94108',
      unsubscribeText: 'Unsubscribe · Manage preferences',
    },
  ],
};
