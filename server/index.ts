import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { store } from './lib/store';
import { storefront } from './lib/storefront';
import { editSpec, extractBrandFromUrl, generateSpec } from './lib/claude';
import type { BrandKit, SavedPage } from '../src/lib/types';

const app = express();
const PORT = Number(process.env.PORT ?? 3001);

app.use(cors());
app.use(express.json({ limit: '8mb' }));

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

// Serve uploaded ad images
app.use('/uploads', express.static(UPLOAD_DIR));

// ---------- Brand kit ----------

app.get('/api/brand', async (_req, res) => {
  const kit = await store.loadBrand();
  if (!kit) return res.status(404).json({ error: 'no_brand_kit' });
  res.json(kit);
});

app.post('/api/brand', async (req, res) => {
  const kit = req.body as BrandKit;
  await store.saveBrand(kit);
  res.json(kit);
});

app.post('/api/brand/extract', async (req, res, next) => {
  try {
    const { url } = req.body as { url: string };
    if (!url) return res.status(400).json({ error: 'url_required' });
    const kit = await extractBrandFromUrl(url);
    await store.saveBrand(kit);
    res.json(kit);
  } catch (err) {
    next(err);
  }
});

// ---------- Products ----------

app.get('/api/products', async (_req, res) => {
  res.json(await storefront.list());
});

// ---------- Generate ----------

app.post('/api/generate', upload.single('ad'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'ad_required' });
    const brandKit = await store.loadBrand();
    if (!brandKit) return res.status(400).json({ error: 'brand_kit_required' });

    const mediaType = (req.file.mimetype as
      | 'image/png'
      | 'image/jpeg'
      | 'image/webp'
      | 'image/gif') ?? 'image/jpeg';
    const adImageBase64 = req.file.buffer.toString('base64');
    const prompt = (req.body.prompt as string) || '';

    const catalog = await storefront.list();
    const spec = await generateSpec({
      adImageBase64,
      adMediaType: mediaType,
      brandKit,
      catalog,
      prompt,
    });

    // Persist the ad image so the page can render with it later if needed
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const ext = mediaType.split('/')[1] ?? 'jpg';
    const adFile = `${randomUUID()}.${ext}`;
    await fs.writeFile(path.join(UPLOAD_DIR, adFile), req.file.buffer);

    const slug = await uniqueSlug(spec.meta.slug);
    spec.meta.slug = slug;

    const page: SavedPage = {
      id: randomUUID(),
      slug,
      spec,
      brandKit,
      adImagePath: `/uploads/${adFile}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      history: [],
    };
    await store.savePage(page);
    res.json(page);
  } catch (err) {
    next(err);
  }
});

// ---------- Pages ----------

app.get('/api/pages/:slug', async (req, res) => {
  const page = await store.getPage(req.params.slug);
  if (!page) return res.status(404).json({ error: 'not_found' });
  res.json(page);
});

app.post('/api/pages/:slug/chat', async (req, res, next) => {
  try {
    const page = await store.getPage(req.params.slug);
    if (!page) return res.status(404).json({ error: 'not_found' });
    const { message } = req.body as { message: string };
    if (!message) return res.status(400).json({ error: 'message_required' });

    const catalog = await storefront.list();
    const updatedSpec = await editSpec({
      currentSpec: page.spec,
      brandKit: page.brandKit,
      catalog,
      message,
    });
    // Preserve slug — chat must not change the URL
    updatedSpec.meta.slug = page.spec.meta.slug;

    page.history.push({ at: new Date().toISOString(), message, specBefore: page.spec });
    page.spec = updatedSpec;
    page.updatedAt = new Date().toISOString();
    await store.savePage(page);
    res.json(page);
  } catch (err) {
    next(err);
  }
});

// ---------- Slug helper ----------

async function uniqueSlug(base: string): Promise<string> {
  const root = base.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '') || 'page';
  const pages = await store.loadPages();
  if (!pages[root]) return root;
  let i = 2;
  while (pages[`${root}-${i}`]) i++;
  return `${root}-${i}`;
}

// ---------- Error handler ----------

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[api error]', err);
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`[api] listening on http://localhost:${PORT}`);
});
