import type { Product, ProductGridSection } from '../../lib/types';
import { getProducts } from '../../data/products';

export function ProductGrid({ section }: { section: ProductGridSection }) {
  const { heading, eyebrow, productHandles, columns } = section.props;
  const items = getProducts(productHandles);
  if (items.length === 0) return null;

  const gridCols =
    columns === 2 ? 'md:grid-cols-2' : columns === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3';

  return (
    <section className="px-6 py-20 md:px-12">
      {(eyebrow || heading) && (
        <header className="mb-12 text-center">
          {eyebrow && <p className="lp-eyebrow mb-3">{eyebrow}</p>}
          {heading && <h2 className="text-3xl md:text-5xl">{heading}</h2>}
        </header>
      )}
      <div className={`grid gap-x-6 gap-y-14 grid-cols-2 ${gridCols}`}>
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <a
      href={`#product-${product.handle}`}
      id={`product-${product.handle}`}
      className="group block"
    >
      <div className="aspect-[4/5] mb-4 overflow-hidden bg-black/5">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <h3 className="lp-display text-base md:text-lg">{product.title}</h3>
          {product.subtitle && (
            <p className="lp-muted mt-1 text-[10px] tracking-edition uppercase">
              {product.subtitle}
            </p>
          )}
        </div>
        <div className="text-right text-sm">
          <span>${product.price}</span>
          {product.comparePrice && (
            <span className="lp-muted ml-2 line-through opacity-60">${product.comparePrice}</span>
          )}
        </div>
      </div>
    </a>
  );
}
