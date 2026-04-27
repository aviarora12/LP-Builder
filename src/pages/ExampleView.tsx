import { Link, useParams } from 'react-router-dom';
import { examplesById } from '../data/examples';
import { LandingPageView } from './LandingPageView';
import { CollectionPageView } from './CollectionPageView';
import { ProductPageView } from './ProductPageView';
import { EmailPreview } from './EmailPreview';

export function ExampleView() {
  const { id } = useParams<{ id: string }>();
  const example = id ? examplesById.get(id) : undefined;

  if (!example) {
    return (
      <div className="min-h-screen bg-paper p-12">
        <p className="lp-display text-2xl">Example not found.</p>
        <Link to="/" className="mt-4 inline-block text-sm underline">
          Back to gallery
        </Link>
      </div>
    );
  }

  return (
    <>
      <ChromeBar example={example} />
      {(() => {
        switch (example.spec.kind) {
          case 'landing':
            return <LandingPageView spec={example.spec} />;
          case 'collection':
            return <CollectionPageView spec={example.spec} />;
          case 'product':
            return <ProductPageView spec={example.spec} />;
          case 'email':
            return <EmailPreview spec={example.spec} />;
        }
      })()}
    </>
  );
}

function ChromeBar({
  example,
}: {
  example: { surfaceLabel: string; spec: { meta: { title: string } } };
}) {
  return (
    <div className="sticky top-0 z-50 flex items-center justify-between border-b border-ink/10 bg-paper/95 px-4 py-2.5 text-xs backdrop-blur">
      <Link to="/" className="flex items-center gap-2 text-ink/80 hover:text-ink">
        <span>←</span>
        <span>Gallery</span>
      </Link>
      <div className="flex items-center gap-3 text-ink/60">
        <span className="lp-edition">{example.surfaceLabel}</span>
        <span>·</span>
        <span className="lp-display">{example.spec.meta.title}</span>
      </div>
      <div className="w-[110px] text-right text-ink/40">Launchpad preview</div>
    </div>
  );
}
