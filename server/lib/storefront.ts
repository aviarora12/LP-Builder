// Stub Shopify Storefront. Reads from a JSON catalog.
// When italic.com Storefront API access lands, swap this module's
// implementation for a real GraphQL client — the call sites don't change.

import fs from 'node:fs/promises';
import path from 'node:path';
import type { Product } from '../../src/lib/types';

const CATALOG_FILE = path.join(process.cwd(), 'server', 'data', 'products.json');

let cache: Product[] | null = null;

export const storefront = {
  async list(): Promise<Product[]> {
    if (!cache) {
      const raw = await fs.readFile(CATALOG_FILE, 'utf8');
      cache = JSON.parse(raw) as Product[];
    }
    return cache;
  },
  async byHandles(handles: string[]): Promise<Product[]> {
    const all = await this.list();
    const map = new Map(all.map((p) => [p.handle, p]));
    return handles.map((h) => map.get(h)).filter((p): p is Product => Boolean(p));
  },
};
