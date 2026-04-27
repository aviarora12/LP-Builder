import Anthropic from '@anthropic-ai/sdk';
import type {
  BrandKit,
  LandingPageSpec,
  Product,
} from '../../src/lib/types';

const MODEL = 'claude-opus-4-7';

export const anthropic = new Anthropic();

// ---------- Tool schemas (force structured JSON) ----------

const themeSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['colors', 'fonts', 'radius'],
  properties: {
    colors: {
      type: 'object',
      additionalProperties: false,
      required: ['primary', 'bg', 'fg', 'accent'],
      properties: {
        primary: { type: 'string', description: 'Hex color, e.g. #1a1a1a' },
        bg: { type: 'string' },
        fg: { type: 'string' },
        accent: { type: 'string' },
      },
    },
    fonts: {
      type: 'object',
      additionalProperties: false,
      required: ['heading', 'body'],
      properties: {
        heading: { type: 'string', description: 'CSS font-family stack' },
        body: { type: 'string' },
      },
    },
    radius: { type: 'string', enum: ['none', 'sm', 'md', 'lg', 'xl'] },
  },
};

const brandKitSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['brandName', 'voice', 'theme'],
  properties: {
    brandName: { type: 'string' },
    url: { type: 'string' },
    voice: {
      type: 'array',
      items: { type: 'string' },
      description: '3-5 short tone-of-voice bullets',
    },
    theme: themeSchema,
    logoUrl: { type: 'string' },
  },
};

const sectionSchema = {
  type: 'object',
  description: 'One section of the landing page. Use sparingly — 4-6 sections total.',
  required: ['id', 'type', 'props'],
  properties: {
    id: { type: 'string', description: 'Stable id, e.g. "hero-1"' },
    type: {
      type: 'string',
      enum: ['hero', 'productGrid', 'feature', 'testimonial', 'bundleCTA'],
    },
    props: {
      type: 'object',
      description:
        'Shape depends on type. hero: {eyebrow?, headline, subhead, ctaLabel, ctaTarget?, imageUrl?, layout: "split"|"centered"|"imageBg"}. productGrid: {heading?, productHandles: string[], columns: 2|3|4}. feature: {heading, body, bullets?: string[], imageUrl?, imagePosition: "left"|"right"}. testimonial: {quote, attribution, role?}. bundleCTA: {heading, subhead?, ctaLabel, productHandles: string[]}.',
    },
  },
};

const pageSpecSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['version', 'meta', 'theme', 'sections'],
  properties: {
    version: { type: 'number', enum: [1] },
    meta: {
      type: 'object',
      additionalProperties: false,
      required: ['title', 'slug', 'description'],
      properties: {
        title: { type: 'string' },
        slug: { type: 'string', description: 'kebab-case url slug' },
        description: { type: 'string' },
      },
    },
    theme: themeSchema,
    sections: { type: 'array', items: sectionSchema, minItems: 3, maxItems: 8 },
  },
};

// ---------- Brand extraction from URL ----------

export async function extractBrandFromUrl(url: string): Promise<BrandKit> {
  const html = await fetchHtml(url);
  const trimmed = stripHtml(html).slice(0, 30_000);

  const res = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 2048,
    thinking: { type: 'adaptive' },
    tool_choice: { type: 'tool', name: 'emit_brand_kit' },
    tools: [
      {
        name: 'emit_brand_kit',
        description: 'Emit the brand kit extracted from the homepage.',
        input_schema: brandKitSchema as any,
      },
    ],
    system:
      'You extract a brand kit from a homepage. Infer brand name, tone of voice (3-5 short bullets), and a coherent theme (colors, fonts, corner radius) that matches the brand\'s visual identity. Use realistic hex colors and CSS font-family stacks. If the brand uses serif display type, reflect that.',
    messages: [
      {
        role: 'user',
        content: `URL: ${url}\n\nHomepage text content:\n\n${trimmed}\n\nEmit the brand kit.`,
      },
    ],
  });

  const tool = res.content.find((b) => b.type === 'tool_use');
  if (!tool || tool.type !== 'tool_use') throw new Error('No tool_use in response');
  const kit = tool.input as BrandKit;
  kit.url = url;
  return kit;
}

async function fetchHtml(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (compatible; LPBuilder/0.1; +https://example.com)',
    },
  });
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  return res.text();
}

function stripHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// ---------- Page generation from ad + brand ----------

interface GenerateInput {
  adImageBase64: string;
  adMediaType: 'image/png' | 'image/jpeg' | 'image/webp' | 'image/gif';
  brandKit: BrandKit;
  catalog: Product[];
  prompt?: string;
}

export async function generateSpec(input: GenerateInput): Promise<LandingPageSpec> {
  const { adImageBase64, adMediaType, brandKit, catalog, prompt } = input;

  // System prompt is stable across requests for a given brand+catalog —
  // cached so iteration is cheap.
  const systemPrompt = buildGenerateSystem(brandKit, catalog);

  const res = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 8192,
    thinking: { type: 'adaptive' },
    cache_control: { type: 'ephemeral' },
    tool_choice: { type: 'tool', name: 'emit_page_spec' },
    tools: [
      {
        name: 'emit_page_spec',
        description:
          'Emit the LandingPageSpec for a shoppable landing page derived from the uploaded ad and brand.',
        input_schema: pageSpecSchema as any,
      },
    ],
    system: [
      { type: 'text', text: systemPrompt, cache_control: { type: 'ephemeral' } },
    ],
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image',
            source: { type: 'base64', media_type: adMediaType, data: adImageBase64 },
          },
          {
            type: 'text',
            text: `Generate a landing page from this ad. ${
              prompt ? `Additional direction: ${prompt}` : 'Pick the most relevant products from the catalog.'
            }`,
          },
        ],
      },
    ],
  });

  const tool = res.content.find((b) => b.type === 'tool_use');
  if (!tool || tool.type !== 'tool_use') throw new Error('No tool_use in response');
  return tool.input as LandingPageSpec;
}

function buildGenerateSystem(brand: BrandKit, catalog: Product[]): string {
  return `You design shoppable Shopify Hydrogen landing pages from ads.

INPUTS YOU GET:
- An ad image (uploaded by the user)
- A brand kit (defines theme, voice — applies to ALL output)
- A product catalog (you may only reference products by handle from this list)

GOAL: produce a LandingPageSpec — 3-6 sections that translate the ad's promise into a shoppable page that feels native to the brand.

SECTION GUIDELINES:
- Open with a "hero" section. Match the ad's hook in headline + subhead.
- Follow with a "productGrid" of 2-4 products that match the ad's theme.
- Use "feature" blocks for product-detail-page-style benefits/story.
- Include 1 "testimonial" if it fits the brand voice.
- Close with "bundleCTA" if there's a natural bundle.
- The theme MUST come from the brand kit (do not invent new colors/fonts).
- ctaTarget on hero should be a product handle from the catalog when shoppable.
- productHandles must come from the catalog below — never invent handles.

BRAND KIT:
${JSON.stringify(brand, null, 2)}

PRODUCT CATALOG (use handles only):
${catalog
  .map(
    (p) =>
      `- ${p.handle}: "${p.title}" $${p.price} — ${p.description} [tags: ${p.tags.join(', ')}]`,
  )
  .join('\n')}

Now emit the LandingPageSpec via the emit_page_spec tool.`;
}

// ---------- Chat edit ----------

interface ChatInput {
  currentSpec: LandingPageSpec;
  brandKit: BrandKit;
  catalog: Product[];
  message: string;
}

export async function editSpec(input: ChatInput): Promise<LandingPageSpec> {
  const { currentSpec, brandKit, catalog, message } = input;

  const res = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 8192,
    thinking: { type: 'adaptive' },
    output_config: { effort: 'medium' },
    tool_choice: { type: 'tool', name: 'emit_page_spec' },
    tools: [
      {
        name: 'emit_page_spec',
        description: 'Emit the updated LandingPageSpec.',
        input_schema: pageSpecSchema as any,
      },
    ],
    system: [
      {
        type: 'text',
        text: buildEditSystem(brandKit, catalog),
        cache_control: { type: 'ephemeral' },
      },
    ],
    messages: [
      {
        role: 'user',
        content: `Current spec:\n\n${JSON.stringify(
          currentSpec,
        )}\n\nUser request: ${message}\n\nEmit the updated full spec. Keep section ids stable when possible. Make ONLY the changes the user asked for — do not redesign other sections.`,
      },
    ],
  });

  const tool = res.content.find((b) => b.type === 'tool_use');
  if (!tool || tool.type !== 'tool_use') throw new Error('No tool_use in response');
  return tool.input as LandingPageSpec;
}

function buildEditSystem(brand: BrandKit, catalog: Product[]): string {
  return `You edit Shopify Hydrogen landing pages via natural-language instructions.

You receive a current LandingPageSpec and a user request. Return the FULL updated spec.

RULES:
- Make ONLY the changes the user asked for.
- Keep section ids stable when a section persists.
- productHandles must come from the catalog below — never invent handles.
- Theme stays in sync with the brand kit unless the user explicitly asks to change it.

BRAND KIT:
${JSON.stringify(brand, null, 2)}

PRODUCT CATALOG (handles only):
${catalog.map((p) => `- ${p.handle}: ${p.title} $${p.price}`).join('\n')}`;
}
