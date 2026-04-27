import type { BrandKit, PageType } from './types';
import type { Brief } from '../data/briefs';
import { italicBrand } from '../data/brand';

// localStorage-backed user state. Persists across sessions.
// - `brandKit` — the editable Italic brand kit
// - `customBriefs` — briefs the user creates from describe-an-ad / upload
// - `imageSources` — paste-bucket of URLs (italic.com PDPs, IG posts, etc.)

const KEYS = {
  brandKit: 'launchpad.brandKit.v1',
  briefs: 'launchpad.briefs.v1',
  imageSources: 'launchpad.imageSources.v1',
} as const;

// ---------- brand kit ----------

export function loadBrandKit(): BrandKit {
  try {
    const raw = localStorage.getItem(KEYS.brandKit);
    if (!raw) return italicBrand;
    const parsed = JSON.parse(raw) as BrandKit;
    // Merge with defaults so missing fields fall back.
    return {
      ...italicBrand,
      ...parsed,
      theme: { ...italicBrand.theme, ...parsed.theme },
    };
  } catch {
    return italicBrand;
  }
}

export function saveBrandKit(kit: BrandKit): void {
  try {
    localStorage.setItem(KEYS.brandKit, JSON.stringify(kit));
  } catch {
    // localStorage can throw in private mode; silently no-op.
  }
}

export function resetBrandKit(): void {
  try {
    localStorage.removeItem(KEYS.brandKit);
  } catch {
    /* */
  }
}

// ---------- briefs ----------

export function loadCustomBriefs(): Brief[] {
  try {
    const raw = localStorage.getItem(KEYS.briefs);
    if (!raw) return [];
    return JSON.parse(raw) as Brief[];
  } catch {
    return [];
  }
}

export function saveCustomBrief(brief: Brief): void {
  const all = loadCustomBriefs();
  const filtered = all.filter((b) => b.id !== brief.id);
  filtered.unshift(brief);
  try {
    localStorage.setItem(KEYS.briefs, JSON.stringify(filtered.slice(0, 25)));
  } catch {
    /* */
  }
}

export function deleteCustomBrief(id: string): void {
  const filtered = loadCustomBriefs().filter((b) => b.id !== id);
  try {
    localStorage.setItem(KEYS.briefs, JSON.stringify(filtered));
  } catch {
    /* */
  }
}

// ---------- image sources ----------

export interface ImageSource {
  id: string;            // local id
  url: string;           // resolved image URL (after og:image extraction)
  sourceUrl?: string;    // original page URL pasted by user
  title?: string;
  addedAt: string;
}

export function loadImageSources(): ImageSource[] {
  try {
    const raw = localStorage.getItem(KEYS.imageSources);
    if (!raw) return [];
    return JSON.parse(raw) as ImageSource[];
  } catch {
    return [];
  }
}

export function saveImageSource(src: ImageSource): void {
  const all = loadImageSources();
  const filtered = all.filter((s) => s.url !== src.url);
  filtered.unshift(src);
  try {
    localStorage.setItem(KEYS.imageSources, JSON.stringify(filtered.slice(0, 50)));
  } catch {
    /* */
  }
}

export function deleteImageSource(id: string): void {
  const filtered = loadImageSources().filter((s) => s.id !== id);
  try {
    localStorage.setItem(KEYS.imageSources, JSON.stringify(filtered));
  } catch {
    /* */
  }
}

// ---------- og:image fetch helper ----------

export async function fetchOgImage(url: string): Promise<{
  ok: boolean;
  image?: string;
  title?: string;
  description?: string;
  error?: string;
}> {
  try {
    const resp = await fetch(`/api/og-image?url=${encodeURIComponent(url)}`);
    return await resp.json();
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'request failed' };
  }
}

// ---------- page-type label helpers ----------

export const PAGE_TYPE_LABELS: Record<PageType, string> = {
  editorial: 'Editorial',
  educational: 'Educational',
  convert: 'Convert',
  'revised-pdp': 'Revised PDP',
};

export const PAGE_TYPE_RATIONALES: Record<PageType, string> = {
  editorial: 'Image-first, copy-as-caption. Best for cold audiences and mood-driven hooks.',
  educational:
    'Functional benefit lead. Best for cold audiences when the hook is the why-not-the-deal.',
  convert: 'Price-anchored, decision-friendly. Best for warm/retarget on a value angle.',
  'revised-pdp':
    'Buy-page first, editorial second. Replaces or augments an existing PDP for retarget traffic.',
};
