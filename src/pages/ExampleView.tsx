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
      <div className="min-h-screen bg-neutral-50 p-12">
        <p>Example not found.</p>
        <Link to="/" className="text-sm underline">Back to gallery</Link>
      </div>
    );
  }

  return (
    <>
      {/* Floating chrome — back link + label */}
      <ChromeBar example={example} />

      {/* Render the appropriate surface based on spec.kind */}
      {(() => {
        switch (example.spec.kind) {
          case 'landing': return <LandingPageView spec={example.spec} />;
          case 'collection': return <CollectionPageView spec={example.spec} />;
          case 'product': return <ProductPageView spec={example.spec} />;
          case 'email': return <EmailPreview spec={example.spec} />;
        }
      })()}
    </>
  );
}

function ChromeBar({ example }: { example: { surfaceLabel: string; spec: { meta: { title: string } } } }) {
  return (
    <div
      className="sticky top-0 z-50 flex items-center justify-between border-b border-neutral-200 bg-white/95 px-4 py-2.5 text-xs backdrop-blur"
    >
      <Link to="/" className="flex items-center gap-2 text-neutral-700 hover:text-black">
        <span>←</span>
        <span>Back to gallery</span>
      </Link>
      <div className="flex items-center gap-3 text-neutral-500">
        <span className="tracking-widest uppercase">{example.surfaceLabel}</span>
        <span>·</span>
        <span>{example.spec.meta.title}</span>
      </div>
      <div className="w-[110px] text-right text-neutral-400">Agent preview</div>
    </div>
  );
}
