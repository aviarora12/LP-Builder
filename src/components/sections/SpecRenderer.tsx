import { useEffect, useState } from 'react';
import type { LandingPageSpec, Product } from '../../lib/types';
import { api, specToCss } from '../../lib/api';
import { Hero } from './Hero';
import { ProductGrid } from './ProductGrid';
import { Feature } from './Feature';
import { Testimonial } from './Testimonial';
import { BundleCTA } from './BundleCTA';

interface Props {
  spec: LandingPageSpec;
}

// SpecRenderer maps each section type → component.
// Adding a new section type? Add it here AND in src/lib/types.ts AND
// in the section schema in server/lib/claude.ts.
export function SpecRenderer({ spec }: Props) {
  const [products, setProducts] = useState<Map<string, Product>>(new Map());

  useEffect(() => {
    api.getProducts().then((list) => {
      setProducts(new Map(list.map((p) => [p.handle, p])));
    });
  }, []);

  return (
    <div className="lp-surface" style={specToCss(spec)}>
      {spec.sections.map((section) => {
        switch (section.type) {
          case 'hero':
            return <Hero key={section.id} section={section} products={products} />;
          case 'productGrid':
            return <ProductGrid key={section.id} section={section} products={products} />;
          case 'feature':
            return <Feature key={section.id} section={section} />;
          case 'testimonial':
            return <Testimonial key={section.id} section={section} />;
          case 'bundleCTA':
            return <BundleCTA key={section.id} section={section} products={products} />;
        }
      })}
    </div>
  );
}
