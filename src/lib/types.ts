// Shared types between server and frontend.
// LandingPageSpec is the source of truth for a generated page —
// reproducible, diffable, and renderable by SpecRenderer.

export type Radius = 'none' | 'sm' | 'md' | 'lg' | 'xl';

export interface Theme {
  colors: {
    primary: string; // hex, e.g. "#1a1a1a"
    bg: string;
    fg: string;
    accent: string;
  };
  fonts: {
    heading: string; // CSS font-family
    body: string;
  };
  radius: Radius;
}

export interface BrandKit {
  brandName: string;
  url?: string;
  voice: string[]; // 3-5 short tone-of-voice bullets
  theme: Theme;
  logoUrl?: string;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  price: number; // USD
  imageUrl: string;
  description: string;
  tags: string[];
}

// ---------- Section types ----------

interface BaseSection {
  id: string;
}

export interface HeroSection extends BaseSection {
  type: 'hero';
  props: {
    eyebrow?: string;
    headline: string;
    subhead: string;
    ctaLabel: string;
    ctaTarget?: string; // product handle or URL
    imageUrl?: string;
    layout: 'split' | 'centered' | 'imageBg';
  };
}

export interface ProductGridSection extends BaseSection {
  type: 'productGrid';
  props: {
    heading?: string;
    productHandles: string[]; // refs into the catalog
    columns: 2 | 3 | 4;
  };
}

export interface FeatureSection extends BaseSection {
  type: 'feature';
  props: {
    heading: string;
    body: string;
    bullets?: string[];
    imageUrl?: string;
    imagePosition: 'left' | 'right';
  };
}

export interface TestimonialSection extends BaseSection {
  type: 'testimonial';
  props: {
    quote: string;
    attribution: string;
    role?: string;
  };
}

export interface BundleCTASection extends BaseSection {
  type: 'bundleCTA';
  props: {
    heading: string;
    subhead?: string;
    ctaLabel: string;
    productHandles: string[];
  };
}

export type Section =
  | HeroSection
  | ProductGridSection
  | FeatureSection
  | TestimonialSection
  | BundleCTASection;

export type SectionType = Section['type'];

// ---------- Page spec ----------

export interface LandingPageSpec {
  version: 1;
  meta: {
    title: string;
    slug: string;
    description: string;
  };
  theme: Theme;
  sections: Section[];
}

// ---------- Persistence wrapper ----------

export interface SavedPage {
  id: string;
  slug: string;
  spec: LandingPageSpec;
  brandKit: BrandKit;
  adImagePath?: string;
  createdAt: string;
  updatedAt: string;
  history: Array<{ at: string; message: string; specBefore: LandingPageSpec }>;
}
