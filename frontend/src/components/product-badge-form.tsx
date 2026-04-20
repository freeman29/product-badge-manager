import { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';

type ProductBadgeFormProps = {
  productId: string;
  productTitle: string;
  initialValue: string;
  saving: boolean;
  feedback: string | null;
  onSave: (value: string) => Promise<void>;
};

export function ProductBadgeForm({
  productId,
  productTitle,
  initialValue,
  saving,
  feedback,
  onSave,
}: ProductBadgeFormProps) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue, productId]);

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={async (event) => {
        event.preventDefault();
        await onSave(value);
      }}
    >
      <label className="text-sm font-medium text-stone-700" htmlFor={productId}>
        Badge label for {productTitle}
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          id={productId}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Featured"
          disabled={saving}
        />
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </Button>
      </div>
      <p className="min-h-5 text-sm text-stone-600">{feedback ?? 'Use an empty value to clear the badge.'}</p>
    </form>
  );
}
