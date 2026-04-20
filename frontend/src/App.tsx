import { useEffect, useState } from 'react';
import { fetchProducts, updateBadgeLabel } from './lib/api';
import { ProductList } from './components/product-list';
import { StatusBanner } from './components/status-banner';
import type { ProductListItem } from './types/products';

export function App() {
  const [products, setProducts] = useState<ProductListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [feedbackById, setFeedbackById] = useState<Record<string, string | null>>({});

  async function loadProducts() {
    try {
      setLoading(true);
      setPageError(null);
      const data = await fetchProducts();
      setProducts(data);
    } catch (error) {
      setPageError(error instanceof Error ? error.message : 'Unable to load products right now.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadProducts();
  }, []);

  async function handleSave(productId: string, value: string) {
    try {
      setSavingId(productId);
      setFeedbackById((current) => ({ ...current, [productId]: null }));
      const result = await updateBadgeLabel(productId, value);
      setProducts((current) =>
        current.map((product) =>
          product.id === productId ? { ...product, badgeLabel: result.badgeLabel } : product,
        ),
      );
      setFeedbackById((current) => ({ ...current, [productId]: 'Saved' }));
    } catch (error) {
      setFeedbackById((current) => ({
        ...current,
        [productId]: error instanceof Error ? error.message : 'Unable to save the badge label.',
      }));
    } finally {
      setSavingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.7),_transparent_35%),linear-gradient(180deg,_#f8f1e6_0%,_#f1e2cf_100%)] px-4 py-10 text-stone-900 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <section className="rounded-[36px] border border-white/70 bg-white/60 p-8 shadow-panel backdrop-blur">
          <p className="text-sm uppercase tracking-[0.4em] text-sand-700">Shopify portfolio sample</p>
          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="font-serif text-5xl leading-tight text-stone-950">Product Badge Manager</h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-700">
                Edit <code>custom.badge_label</code> values from a focused React admin surface, push them through a
                NestJS API, and render the same metafield on the storefront with Liquid.
              </p>
            </div>
            <div className="rounded-[28px] bg-stone-900 px-5 py-4 text-sm text-stone-100">
              <p className="uppercase tracking-[0.25em] text-stone-400">Workflow</p>
              <p className="mt-2">React + Tailwind</p>
              <p>NestJS + Shopify Admin GraphQL</p>
              <p>Liquid storefront snippet</p>
            </div>
          </div>
        </section>

        <StatusBanner message={pageError} />

        <ProductList
          products={products}
          loading={loading}
          savingId={savingId}
          feedbackById={feedbackById}
          onSave={handleSave}
        />
      </div>
    </main>
  );
}
