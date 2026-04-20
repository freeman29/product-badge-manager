import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { ProductBadgeForm } from './product-badge-form';
import type { ProductListItem } from '../types/products';

type ProductCardProps = {
  product: ProductListItem;
  saving: boolean;
  feedback: string | null;
  onSave: (value: string) => Promise<void>;
};

export function ProductCard({ product, saving, feedback, onSave }: ProductCardProps) {
  return (
    <Card className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="space-y-3">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">{product.handle}</p>
            <h2 className="font-serif text-3xl text-stone-950">{product.title}</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>{product.status}</Badge>
            <Badge className="bg-stone-100 text-stone-700">
              Updated {new Date(product.updatedAt).toLocaleDateString()}
            </Badge>
          </div>
        </div>
        <div className="rounded-3xl bg-stone-900 px-4 py-3 text-sm text-stone-50">
          <p className="text-xs uppercase tracking-[0.2em] text-stone-400">Current badge</p>
          <p className="mt-2 text-lg font-semibold">{product.badgeLabel || 'No badge set'}</p>
        </div>
      </div>
      <ProductBadgeForm
        productId={product.id}
        productTitle={product.title}
        initialValue={product.badgeLabel}
        saving={saving}
        feedback={feedback}
        onSave={onSave}
      />
    </Card>
  );
}
