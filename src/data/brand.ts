import type { BrandKit } from '../lib/types';

// italic.com brand kit — distilled from the homepage.
// Cream/paper background, near-black ink, restrained serif display,
// "luxury minimalism" sans for body. Forest-green accent for trust signals.
// Replace with a real extraction once the agent is wired up.
export const italicBrand: BrandKit = {
  brandName: 'Italic',
  url: 'https://italic.com',
  logoText: 'Italic',
  voice: [
    'Direct and unembellished — name the factory, name the price',
    'Authority without pretension; explain the why',
    'Editorial cadence: short paragraphs, occasional pull quotes',
    'No hype words ("game-changing", "revolutionary"); evidence over adjectives',
  ],
  theme: {
    colors: {
      primary: '#1a1a1a',
      bg: '#f5f1ea',
      fg: '#1a1a1a',
      accent: '#2d4a36',
      muted: '#8a8278',
    },
    fonts: {
      heading: '"Tiempos Headline", "Playfair Display", Georgia, serif',
      body: '"Söhne", "Inter", system-ui, -apple-system, sans-serif',
    },
    radius: 'none',
  },
};
