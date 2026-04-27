// Spec types — the agent's output contract.
// Every renderable surface is a `PageSpec` (one of four kinds). When the
// harness gets wired up later, the agent emits one of these JSON blobs and
// the existing renderers in src/components/ display it. No backend needed.

export type Radius = 'none' | 'sm' | 'md' | 'lg' | 'xl';

export interface Theme {
  colors: {
    primary: string;
    bg: string;
    fg: string;
    accent: string;
    muted: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  radius: Radius;
}

export interface BrandKit {
  brandName: string;
  url?: string;
  voice: string[];
  theme: Theme;
  logoText?: string;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  subtitle?: string;
  price: number;
  comparePrice?: number;
  imageUrl: string;
  galleryUrls?: string[];
  description: string;
  details?: string[];
  factoryNote?: string;
  tags: string[];
  vendor?: string;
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
    subhead?: string;
    ctaLabel: string;
    ctaTarget?: string;
    imageUrl?: string;
    layout: 'split' | 'centered' | 'imageBg';
  };
}

export interface ProductGridSection extends BaseSection {
  type: 'productGrid';
  props: {
    heading?: string;
    eyebrow?: string;
    productHandles: string[];
    columns: 2 | 3 | 4;
  };
}

export interface FeatureSection extends BaseSection {
  type: 'feature';
  props: {
    eyebrow?: string;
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

export interface ValuePropsSection extends BaseSection {
  type: 'valueProps';
  props: {
    heading?: string;
    items: Array<{ title: string; body: string }>;
  };
}

export interface FactoryStorySection extends BaseSection {
  type: 'factoryStory';
  props: {
    eyebrow?: string;
    heading: string;
    body: string;
    location: string;
    imageUrl: string;
  };
}

export interface ComparisonSection extends BaseSection {
  type: 'comparison';
  props: {
    heading: string;
    subhead?: string;
    rows: Array<{ label: string; us: string; them: string }>;
    usLabel?: string;
    themLabel?: string;
  };
}

export interface FaqSection extends BaseSection {
  type: 'faq';
  props: {
    heading?: string;
    items: Array<{ q: string; a: string }>;
  };
}

export interface EditorialSection extends BaseSection {
  type: 'editorial';
  props: {
    heading: string;
    body: string;
    imageUrl?: string;
  };
}

export type Section =
  | HeroSection
  | ProductGridSection
  | FeatureSection
  | TestimonialSection
  | BundleCTASection
  | ValuePropsSection
  | FactoryStorySection
  | ComparisonSection
  | FaqSection
  | EditorialSection;

// ---------- Page kinds ----------

export interface BasePageSpec {
  version: 1;
  meta: { title: string; slug: string; description: string };
  theme: Theme;
}

export interface LandingPageSpec extends BasePageSpec {
  kind: 'landing';
  sections: Section[];
}

export interface CollectionPageSpec extends BasePageSpec {
  kind: 'collection';
  hero: {
    eyebrow?: string;
    headline: string;
    subhead?: string;
    imageUrl?: string;
  };
  productHandles: string[];
  sections?: Section[]; // optional editorial blocks interleaved
}

export interface ProductPageSpec extends BasePageSpec {
  kind: 'product';
  productHandle: string;
  highlights: string[]; // bullet list above add-to-cart
  sections?: Section[]; // editorial / cross-sell below the fold
  relatedHandles?: string[];
}

export interface EmailSpec extends BasePageSpec {
  kind: 'email';
  preheader: string;
  fromName: string;
  subject: string;
  blocks: EmailBlock[];
}

export type EmailBlock =
  | { type: 'header'; brandText: string }
  | { type: 'hero'; headline: string; subhead?: string; imageUrl?: string; ctaLabel?: string; ctaTarget?: string }
  | { type: 'text'; body: string }
  | { type: 'productRow'; productHandles: string[]; heading?: string }
  | { type: 'cta'; label: string; target: string }
  | { type: 'divider' }
  | { type: 'footer'; address: string; unsubscribeText?: string };

export type PageSpec = LandingPageSpec | CollectionPageSpec | ProductPageSpec | EmailSpec;
