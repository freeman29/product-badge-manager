import { ProductCard } from './product-card';
import { Skeleton } from './ui/skeleton';
import type { ProductListItem } from '../types/products';

type ProductListProps = {
  products: ProductListItem[];
  loading: boolean;
  savingId: string | null;
  feedbackById: Record<string, string | null>;
  onSave: (productId: string, value: string) => Promise<void>;
};

export function ProductList({
  products,
  loading,
  savingId,
  feedbackById,
  onSave,
}: ProductListProps) {
  if (loading) {
    return (
      <div className="grid gap-5">
        <Skeleton className="h-56" />
        <Skeleton className="h-56" />
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="rounded-[32px] border border-dashed border-stone-300 p-10 text-center text-stone-600">
        No products were returned from Shopify.
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          saving={savingId === product.id}
          feedback={feedbackById[product.id] ?? null}
          onSave={(value) => onSave(product.id, value)}
        />
      ))}
    </div>
  );
}
