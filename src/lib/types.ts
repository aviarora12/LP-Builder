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

// Headlines support italic emphasis on 1–2 words via *asterisk* markers.
// e.g. "The beach towel that *says it for you.*" — renderers split on the
// markers and wrap matching spans in <em>. Voice rule: never italicize the
// whole headline.

export interface AnnouncementBarSection extends BaseSection {
  type: 'announcementBar';
  props: {
    items: string[]; // rotates / pipe-separates depending on count
    background: 'ink' | 'navy';
  };
}

export interface BreadcrumbSection extends BaseSection {
  type: 'breadcrumb';
  props: {
    crumbs: Array<{ label: string; href?: string }>;
  };
}

export interface HeroSection extends BaseSection {
  type: 'hero';
  props: {
    eyebrow?: string;
    edition?: { left: string; right: string }; // edition markers (editorial)
    headline: string; // supports *italic* markers
    subhead?: string;
    metaStrip?: string[]; // "The beach towel · Says it for you · $58"
    ctaLabel?: string;
    ctaTarget?: string;
    imageUrl?: string;
    layout: 'split' | 'centered' | 'imageBg' | 'editorial'; // editorial = full-bleed, no CTA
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
    eyebrow?: string; // numbered "01 — theme"
    heading: string;
    body: string;
    imageUrl?: string;
    imagePosition?: 'left' | 'right';
    caption?: string; // photo caption "[number] — [context]"
  };
}

export interface EditorialPullQuoteSection extends BaseSection {
  type: 'editorialPullQuote';
  props: {
    eyebrow?: string;
    quote: string; // single sentence, supports *italic* markers
    background?: 'paper' | 'bone' | 'ink';
  };
}

export interface FramePhotoGridSection extends BaseSection {
  type: 'framePhotoGrid';
  props: {
    frames: Array<{
      imageUrl: string;
      label: string; // "The cloth"
      meta: string;  // "Loose weave · 700 GSM"
    }>;
  };
}

export interface SpecsStripSection extends BaseSection {
  type: 'specsStrip';
  props: {
    background: 'bone' | 'ink' | 'navy';
    items: Array<{ value: string; label: string }>;
  };
}

export interface ClosingStatementSection extends BaseSection {
  type: 'closingStatement';
  props: {
    eyebrow?: string;
    headline: string; // supports *italic* markers
    ctaLabel?: string;
    ctaTarget?: string;
    background: 'ink' | 'navy' | 'paper';
  };
}

export interface CareStepsSection extends BaseSection {
  type: 'careSteps';
  props: {
    eyebrow?: string;
    heading?: string;
    steps: Array<{ label: string; body: string }>; // 4 numbered steps (i / ii / iii / iv)
  };
}

export type Section =
  | AnnouncementBarSection
  | BreadcrumbSection
  | HeroSection
  | ProductGridSection
  | FeatureSection
  | TestimonialSection
  | BundleCTASection
  | ValuePropsSection
  | FactoryStorySection
  | ComparisonSection
  | FaqSection
  | EditorialSection
  | EditorialPullQuoteSection
  | FramePhotoGridSection
  | SpecsStripSection
  | ClosingStatementSection
  | CareStepsSection;

// ---------- Page kinds ----------

export interface BasePageSpec {
  version: 1;
  meta: { title: string; slug: string; description: string };
  theme: Theme;
}

export type PageType = 'editorial' | 'educational' | 'convert' | 'revised-pdp';

export interface LandingPageSpec extends BasePageSpec {
  kind: 'landing';
  pageType?: PageType; // editorial / educational / convert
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
