import { useState } from 'react';
import { api } from '../lib/api';
import type { BrandKit } from '../lib/types';

interface Props {
  brandKit: BrandKit | null;
  onChange: (kit: BrandKit) => void;
}

export function BrandKitPanel({ brandKit, onChange }: Props) {
  const [url, setUrl] = useState(brandKit?.url ?? 'https://italic.com');
  const [extracting, setExtracting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function extract() {
    setError(null);
    setExtracting(true);
    try {
      const kit = await api.extractBrand(url);
      onChange(kit);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to extract brand');
    } finally {
      setExtracting(false);
    }
  }

  return (
    <section className="rounded-lg border border-neutral-200 bg-white p-5">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-700">
        Brand kit
      </h2>
      <div className="mb-4 flex gap-2">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://yourbrand.com"
          className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm"
        />
        <button
          onClick={extract}
          disabled={extracting || !url}
          className="rounded bg-neutral-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {extracting ? 'Reading…' : 'Extract'}
        </button>
      </div>
      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
      {brandKit && (
        <div className="space-y-2 text-sm">
          <div>
            <span className="font-medium">{brandKit.brandName}</span>
            {brandKit.url && <span className="ml-2 text-neutral-500">{brandKit.url}</span>}
          </div>
          <div className="flex gap-2">
            {Object.entries(brandKit.theme.colors).map(([k, v]) => (
              <div key={k} className="text-center">
                <div
                  className="h-8 w-8 rounded border border-neutral-200"
                  style={{ background: v }}
                  title={`${k}: ${v}`}
                />
                <div className="mt-1 text-[10px] text-neutral-500">{k}</div>
              </div>
            ))}
          </div>
          <div className="text-xs text-neutral-600">
            <div>Heading: {brandKit.theme.fonts.heading}</div>
            <div>Body: {brandKit.theme.fonts.body}</div>
          </div>
          {brandKit.voice.length > 0 && (
            <ul className="list-disc pl-5 text-xs text-neutral-600">
              {brandKit.voice.map((v, i) => (
                <li key={i}>{v}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
