// Vercel serverless function — fetches a public URL and returns its
// og:image. Used by the Upload screen so a user can paste an italic.com
// PDP URL or an Instagram post URL and Launchpad pulls the hero image
// without a CORS round-trip in the browser.
//
// Endpoint: /api/og-image?url=<encoded-url>
// Response: { ok: true, image: string, title?: string, description?: string }
//        or { ok: false, error: string }

const ALLOWED_HOSTS = [
  'italic.com',
  'www.italic.com',
  'images.italic.com',
  'cdn.italic.com',
  'instagram.com',
  'www.instagram.com',
  'www.facebook.com',
  'images.unsplash.com',
];

export default async function handler(req: Request): Promise<Response> {
  const params = new URL(req.url).searchParams;
  const target = params.get('url');

  if (!target) {
    return json({ ok: false, error: 'missing ?url=' }, 400);
  }

  let parsed: URL;
  try {
    parsed = new URL(target);
  } catch {
    return json({ ok: false, error: 'invalid URL' }, 400);
  }

  // Allowlist hosts to avoid being a generic open proxy.
  const allowed = ALLOWED_HOSTS.some((h) => parsed.hostname === h || parsed.hostname.endsWith('.' + h));
  if (!allowed) {
    return json(
      {
        ok: false,
        error: `host ${parsed.hostname} not allowed. Allowed: ${ALLOWED_HOSTS.join(', ')}`,
      },
      403,
    );
  }

  try {
    const upstream = await fetch(parsed.toString(), {
      headers: {
        // Pretend to be a regular browser; many sites gate scrapers.
        'user-agent':
          'Mozilla/5.0 (compatible; LaunchpadBot/0.1; +https://italic.com/launchpad)',
        accept: 'text/html,application/xhtml+xml',
      },
      // Vercel edge has a default 30s timeout — fine.
      redirect: 'follow',
    });

    if (!upstream.ok) {
      return json({ ok: false, error: `upstream ${upstream.status}` }, 502);
    }

    const contentType = upstream.headers.get('content-type') ?? '';
    if (contentType.startsWith('image/')) {
      // The URL itself is the image — return it as-is.
      return json({ ok: true, image: parsed.toString() });
    }

    const html = await upstream.text();
    const meta = extractMeta(html);
    if (!meta.image) {
      return json({ ok: false, error: 'no og:image found' }, 404);
    }
    // Some og:image are protocol-relative or root-relative.
    const absoluteImage = absolutize(meta.image, parsed);
    return json({
      ok: true,
      image: absoluteImage,
      title: meta.title,
      description: meta.description,
    });
  } catch (err) {
    return json(
      { ok: false, error: err instanceof Error ? err.message : 'fetch failed' },
      500,
    );
  }
}

function extractMeta(html: string): { image?: string; title?: string; description?: string } {
  // Prefer og:* / twitter:* meta. Last-resort: <link rel="image_src">.
  const grab = (re: RegExp) => {
    const m = re.exec(html);
    return m?.[1]?.trim();
  };
  const image =
    grab(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
    grab(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i) ||
    grab(/<link[^>]+rel=["']image_src["'][^>]+href=["']([^"']+)["']/i);
  const title =
    grab(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) ||
    grab(/<title>([^<]+)<\/title>/i);
  const description =
    grab(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i) ||
    grab(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
  return { image, title, description };
}

function absolutize(url: string, base: URL): string {
  try {
    return new URL(url, base).toString();
  } catch {
    return url;
  }
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      // Allow the browser to call this from the Vercel domain.
      'cache-control': 'public, max-age=300, s-maxage=3600',
    },
  });
}

export const config = { runtime: 'edge' };
