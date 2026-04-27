import type { BrandKit } from '../lib/types';

// Italic brand kit — canonical tokens per /docs/skills/voice-and-copy.md and CLAUDE.md.
// Tenor Sans (display) + Instrument Serif (italic emphasis) + Inter 300 (body).
// Bone / paper / ink / stripe-navy / terracotta. No gradients. No purple.
export const italicBrand: BrandKit = {
  brandName: 'Italic',
  url: 'https://italic.com',
  logoText: 'Italic',
  voice: [
    'Factory-direct, lifestyle-first, quietly confident.',
    'Sentence case. Period-heavy rhythm. Fragments are fine.',
    'Italic emphasis on 1–2 words per headline, never the whole line.',
    'No exclamation points. No "premium," "elevated," "indulge," "curated."',
    'Price gap is an anchor, not a discount. "$58 / $95 elsewhere," never "Save 39%."',
  ],
  theme: {
    colors: {
      primary: '#1A1611', // ink
      bg: '#F5F0E4',      // paper
      fg: '#1A1611',      // ink
      accent: '#1B2640',  // stripe-navy
      muted: '#6B6358',   // warm muted
    },
    fonts: {
      heading: '"Tenor Sans", "Instrument Serif", Georgia, serif',
      body: '"Inter", system-ui, -apple-system, sans-serif',
    },
    radius: 'none',
  },
};

// Editorial-page surface uses bone (warmer) instead of paper to differentiate
// hero sections from interior shop modules. Same fonts, same ink.
export const italicEditorialBrand: BrandKit = {
  ...italicBrand,
  theme: {
    ...italicBrand.theme,
    colors: {
      ...italicBrand.theme.colors,
      bg: '#EFE8DA', // bone
    },
  },
};
