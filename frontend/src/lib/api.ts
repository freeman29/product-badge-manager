import type { ProductListItem } from '../types/products';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001';

export async function fetchProducts(): Promise<ProductListItem[]> {
  const response = await fetch(`${API_BASE}/api/products?first=10`);
  if (!response.ok) {
    throw new Error('Unable to load products right now.');
  }

  return response.json() as Promise<ProductListItem[]>;
}

export async function updateBadgeLabel(productId: string, value: string) {
  const response = await fetch(`${API_BASE}/api/products/${encodeURIComponent(productId)}/badge`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ value }),
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { message?: string } | null;
    throw new Error(payload?.message ?? 'Unable to save the badge label.');
  }

  return response.json() as Promise<{ badgeLabel: string }>;
}
