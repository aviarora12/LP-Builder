import type { Product, ProductGridSection } from '../../lib/types';

interface Props {
  section: ProductGridSection;
  products: Map<string, Product>;
}

export function ProductGrid({ section, products }: Props) {
  const { heading, productHandles, columns } = section.props;
  const items = productHandles.map((h) => products.get(h)).filter((p): p is Product => Boolean(p));
  if (items.length === 0) return null;

  const gridCols = columns === 2 ? 'md:grid-cols-2' : columns === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3';

  return (
    <section className="px-6 py-20 md:px-12">
      {heading && <h2 className="mb-12 text-center text-4xl font-semibold">{heading}</h2>}
      <div className={`grid gap-8 grid-cols-1 ${gridCols}`}>
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <a
      href={`#product-${product.handle}`}
      id={`product-${product.handle}`}
      className="group block"
    >
      <div className="aspect-[4/5] mb-3 overflow-hidden rounded-md bg-neutral-100">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
        />
      </div>
      <div className="flex items-baseline justify-between">
        <h3 className="text-base font-medium">{product.title}</h3>
        <span className="text-sm opacity-70">${product.price}</span>
      </div>
    </a>
  );
}
