import type { BrandKit, LandingPageSpec, Product, SavedPage } from './types';

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${text}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  async getBrand(): Promise<BrandKit | null> {
    const res = await fetch('/api/brand');
    if (res.status === 404) return null;
    return json<BrandKit>(res);
  },
  async saveBrand(kit: BrandKit): Promise<BrandKit> {
    return json<BrandKit>(
      await fetch('/api/brand', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(kit),
      }),
    );
  },
  async extractBrand(url: string): Promise<BrandKit> {
    return json<BrandKit>(
      await fetch('/api/brand/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      }),
    );
  },
  async getProducts(): Promise<Product[]> {
    return json<Product[]>(await fetch('/api/products'));
  },
  async generate(adFile: File, prompt: string): Promise<SavedPage> {
    const fd = new FormData();
    fd.append('ad', adFile);
    fd.append('prompt', prompt);
    return json<SavedPage>(await fetch('/api/generate', { method: 'POST', body: fd }));
  },
  async chat(slug: string, message: string): Promise<SavedPage> {
    return json<SavedPage>(
      await fetch(`/api/pages/${slug}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      }),
    );
  },
  async getPage(slug: string): Promise<SavedPage> {
    return json<SavedPage>(await fetch(`/api/pages/${slug}`));
  },
};

export function specToCss(spec: LandingPageSpec): React.CSSProperties {
  return {
    ['--lp-color-primary' as string]: spec.theme.colors.primary,
    ['--lp-color-bg' as string]: spec.theme.colors.bg,
    ['--lp-color-fg' as string]: spec.theme.colors.fg,
    ['--lp-color-accent' as string]: spec.theme.colors.accent,
    ['--lp-font-heading' as string]: spec.theme.fonts.heading,
    ['--lp-font-body' as string]: spec.theme.fonts.body,
  };
}
