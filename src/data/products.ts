import type { Product } from '../lib/types';

// Italic-style catalog. 12 products across the core categories italic.com sells:
// cashmere, leather goods, silk, denim, footwear, home/towels, accessories.
// Prices follow italic's "factory-direct" pattern (60-75% off comparable retail).
// Image URLs use Unsplash and reflect the brand's editorial-photography aesthetic.

export const italicProducts: Product[] = [
  {
    id: 'p_001',
    handle: 'cashmere-crew-sweater',
    title: 'Grade-A Cashmere Crew',
    subtitle: 'Inner Mongolia',
    price: 120,
    comparePrice: 380,
    imageUrl: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&auto=format&fit=crop',
    galleryUrls: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1200&auto=format&fit=crop',
    ],
    description:
      'Spun from grade-A two-ply cashmere — fibers measured at 14.5 microns, longer than 36mm. Knit at the same Inner Mongolia mill that supplies Loro Piana and Brunello Cucinelli.',
    details: [
      '100% Grade-A two-ply cashmere',
      '14.5 micron / 36mm+ fiber length',
      'Hand-linked seams, jersey knit',
      'Hand wash cold or dry clean',
    ],
    factoryNote: 'King Deer Cashmere · Inner Mongolia, China',
    tags: ['knitwear', 'cashmere', 'sweater', 'core'],
    vendor: 'Italic',
  },
  {
    id: 'p_002',
    handle: 'italian-leather-tote',
    title: 'Vegetable-Tanned Tote',
    subtitle: 'Tuscany',
    price: 180,
    comparePrice: 695,
    imageUrl: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=1200&auto=format&fit=crop',
    galleryUrls: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&auto=format&fit=crop',
    ],
    description:
      'Full-grain Tuscan calfskin, vegetable-tanned over 30 days at a Consorzio Vera Pelle Italiana Conciata al Vegetale tannery. Hand-cut and edge-painted in Florence.',
    details: [
      'Full-grain Tuscan calfskin',
      '30-day vegetable tannage',
      'Hand-painted edges',
      'Cotton-twill lining, two interior pockets',
    ],
    factoryNote: 'Conceria Walpier · Castelfiorentino, Italy',
    tags: ['leather', 'bag', 'tote', 'core'],
    vendor: 'Italic',
  },
  {
    id: 'p_003',
    handle: 'mulberry-silk-shirt',
    title: '22-Momme Silk Shirt',
    subtitle: 'Hangzhou',
    price: 95,
    comparePrice: 295,
    imageUrl: 'https://images.unsplash.com/photo-1602573991155-21f0143bb45c?w=1200&auto=format&fit=crop',
    galleryUrls: [
      'https://images.unsplash.com/photo-1602573991155-21f0143bb45c?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=1200&auto=format&fit=crop',
    ],
    description:
      '22-momme mulberry silk woven in Hangzhou, the textile capital of China since the 13th century. Heavier and more opaque than the 16-momme silk most retailers use.',
    details: [
      '100% mulberry silk, 22-momme',
      'Mother-of-pearl buttons',
      'French seams throughout',
      'Hand wash cold',
    ],
    factoryNote: 'Wensli · Hangzhou, China',
    tags: ['silk', 'shirt', 'top'],
    vendor: 'Italic',
  },
  {
    id: 'p_004',
    handle: 'japanese-selvedge-denim',
    title: 'Kaihara Selvedge Denim',
    subtitle: 'Hiroshima',
    price: 110,
    comparePrice: 295,
    imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=1200&auto=format&fit=crop',
    galleryUrls: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1200&auto=format&fit=crop',
    ],
    description:
      '13.5oz selvedge denim from Kaihara Mills, the same Hiroshima loom that supplies Levi\'s Made & Crafted and A.P.C. Mid-rise straight leg, sanforized.',
    details: [
      '13.5oz Kaihara selvedge',
      'Mid-rise straight leg',
      'Sanforized — minimal shrinkage',
      'YKK zipper, leather patch',
    ],
    factoryNote: 'Kaihara Mills · Hiroshima, Japan',
    tags: ['denim', 'jeans', 'bottom', 'core'],
    vendor: 'Italic',
  },
  {
    id: 'p_005',
    handle: 'merino-wool-tee',
    title: '17.5-Micron Merino Tee',
    subtitle: 'Sydney',
    price: 65,
    comparePrice: 145,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&auto=format&fit=crop',
    description:
      '17.5-micron Australian merino — fine enough to feel like cotton, technical enough to wear three days running. Naturally odor-resistant and temperature-regulating.',
    details: [
      '100% Australian merino, 17.5 micron',
      'Crew neck, regular fit',
      'Machine wash cold, lay flat',
    ],
    factoryNote: 'Macquarie · Sydney, Australia',
    tags: ['tee', 'merino', 'top', 'core'],
    vendor: 'Italic',
  },
  {
    id: 'p_006',
    handle: 'leather-derby-shoe',
    title: 'Goodyear-Welted Derby',
    subtitle: 'Le Marche',
    price: 220,
    comparePrice: 595,
    imageUrl: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=1200&auto=format&fit=crop',
    galleryUrls: [
      'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582897085656-c636d006a246?w=1200&auto=format&fit=crop',
    ],
    description:
      'Goodyear-welted construction in vegetable-tanned calf leather, made at a Le Marche workshop that has been producing dress shoes since 1936. Resoleable indefinitely.',
    details: [
      'Goodyear-welted, leather-soled',
      'Full-grain Italian calf upper',
      'Resoleable — built to last decades',
    ],
    factoryNote: 'Calzaturificio Magnanni · Le Marche, Italy',
    tags: ['shoe', 'leather', 'footwear'],
    vendor: 'Italic',
  },
  {
    id: 'p_007',
    handle: 'offline-towel',
    title: 'Offline Bath Towel',
    subtitle: 'Aegean',
    price: 45,
    comparePrice: 95,
    imageUrl: 'https://images.unsplash.com/photo-1619858516893-b88a05c89e62?w=1200&auto=format&fit=crop',
    galleryUrls: [
      'https://images.unsplash.com/photo-1619858516893-b88a05c89e62?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1631049552057-403cdb8f001b?w=1200&auto=format&fit=crop',
    ],
    description:
      'Long-staple Aegean cotton, 700 GSM, woven on jacquard looms in Denizli — the same region that supplies most of the world\'s premium hospitality towels.',
    details: [
      '100% long-staple Aegean cotton',
      '700 GSM, plush hand',
      'Made in Denizli, Turkey',
      'Available in 5 muted tones',
    ],
    factoryNote: 'Özdilek · Denizli, Turkey',
    tags: ['home', 'towel', 'bath'],
    vendor: 'Italic',
  },
  {
    id: 'p_008',
    handle: 'helm-and-oar-trunk',
    title: 'Helm & Oar Swim Trunk',
    subtitle: 'Mallorca',
    price: 75,
    comparePrice: 185,
    imageUrl: 'https://images.unsplash.com/photo-1583846552345-d27d23bcdee6?w=1200&auto=format&fit=crop',
    description:
      'Quick-dry recycled nylon trunk cut in a 6.5" inseam. Made at the Mallorca workshop that produces swim for La Perla and Vilebrequin.',
    details: [
      'Recycled nylon, quick-dry',
      '6.5" inseam, mid-rise',
      'Mesh liner, three pockets',
    ],
    factoryNote: 'Confecciones Mallorca · Palma, Spain',
    tags: ['swim', 'trunk', 'summer'],
    vendor: 'Italic',
  },
  {
    id: 'p_009',
    handle: 'riviera-linen-shirt',
    title: 'Riviera Linen Shirt',
    subtitle: 'Biella',
    price: 85,
    comparePrice: 245,
    imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1200&auto=format&fit=crop',
    description:
      'Italian Solbiati linen woven in Biella, garment-washed for the lived-in drape. Camp collar, mother-of-pearl buttons, designed to wear unbuttoned over a swim trunk.',
    details: [
      '100% Solbiati linen',
      'Camp collar, relaxed fit',
      'Garment-washed for soft hand',
    ],
    factoryNote: 'Solbiati · Biella, Italy',
    tags: ['linen', 'shirt', 'summer', 'top'],
    vendor: 'Italic',
  },
  {
    id: 'p_010',
    handle: 'cashmere-throw',
    title: 'Cashmere Throw Blanket',
    subtitle: 'Inner Mongolia',
    price: 195,
    comparePrice: 595,
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&auto=format&fit=crop',
    description:
      '100% grade-A cashmere throw, 50" x 70". Same mill as our crew sweater. Hand-fringed edges; soft enough to wrap a child in, structured enough to drape over a sofa arm.',
    details: ['100% Grade-A cashmere', '50" x 70"', 'Hand-fringed edges'],
    factoryNote: 'King Deer Cashmere · Inner Mongolia, China',
    tags: ['home', 'cashmere', 'blanket'],
    vendor: 'Italic',
  },
  {
    id: 'p_011',
    handle: 'leather-card-holder',
    title: 'Vegetable-Tanned Card Holder',
    subtitle: 'Tuscany',
    price: 35,
    comparePrice: 145,
    imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=1200&auto=format&fit=crop',
    description:
      'Same Tuscan tannery, four card slots, slim profile. Patinas beautifully — the leather will deepen and soften with daily use.',
    details: ['Full-grain Tuscan calfskin', 'Four card slots, one note pocket'],
    factoryNote: 'Conceria Walpier · Castelfiorentino, Italy',
    tags: ['leather', 'wallet', 'accessory'],
    vendor: 'Italic',
  },
  {
    id: 'p_012',
    handle: 'oxford-cloth-shirt',
    title: 'Japanese Oxford Shirt',
    subtitle: 'Aichi',
    price: 75,
    comparePrice: 195,
    imageUrl: 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=1200&auto=format&fit=crop',
    description:
      'Heavyweight Japanese oxford from a 100-year-old mill in Aichi prefecture. Single-needle stitching, button-down collar, rolls up perfectly under a sweater.',
    details: ['100% Japanese oxford cloth', 'Single-needle 16 SPI', 'Button-down collar'],
    factoryNote: 'Toyoshima · Aichi, Japan',
    tags: ['shirt', 'oxford', 'top', 'core'],
    vendor: 'Italic',
  },
];

export const productsByHandle = new Map(italicProducts.map((p) => [p.handle, p]));

export function getProduct(handle: string): Product | undefined {
  return productsByHandle.get(handle);
}

export function getProducts(handles: string[]): Product[] {
  return handles.map((h) => productsByHandle.get(h)).filter((p): p is Product => Boolean(p));
}
