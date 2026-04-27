import fs from 'node:fs/promises';
import path from 'node:path';
import type { BrandKit, SavedPage } from '../../src/lib/types';

const DATA_DIR = path.join(process.cwd(), 'server', 'data');
const PAGES_FILE = path.join(DATA_DIR, 'pages.json');
const BRAND_FILE = path.join(DATA_DIR, 'brand-kit.json');

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(file, 'utf8');
    return JSON.parse(raw) as T;
  } catch (err: any) {
    if (err.code === 'ENOENT') return fallback;
    throw err;
  }
}

async function writeJson(file: string, value: unknown): Promise<void> {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(value, null, 2));
}

export const store = {
  async loadBrand(): Promise<BrandKit | null> {
    return readJson<BrandKit | null>(BRAND_FILE, null);
  },
  async saveBrand(kit: BrandKit): Promise<BrandKit> {
    await writeJson(BRAND_FILE, kit);
    return kit;
  },
  async loadPages(): Promise<Record<string, SavedPage>> {
    return readJson<Record<string, SavedPage>>(PAGES_FILE, {});
  },
  async getPage(slug: string): Promise<SavedPage | null> {
    const pages = await this.loadPages();
    return pages[slug] ?? null;
  },
  async savePage(page: SavedPage): Promise<SavedPage> {
    const pages = await this.loadPages();
    pages[page.slug] = page;
    await writeJson(PAGES_FILE, pages);
    return page;
  },
};
