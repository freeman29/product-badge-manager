# Product Badge Manager Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a compact Shopify portfolio sample with a React admin UI, a NestJS API for Shopify Admin GraphQL metafield updates, Liquid theme demo files, and portfolio-focused documentation.

**Architecture:** Use a small monorepo with `frontend/`, `backend/`, and `theme/`. The backend owns Shopify access and exposes two API endpoints; the frontend consumes those endpoints and manages per-product editing state; the theme demonstrates storefront rendering via Liquid.

**Tech Stack:** `pnpm`, Vite, React, TypeScript, Tailwind CSS, shadcn-style UI primitives, NestJS, Vitest, Jest, Shopify Admin GraphQL, Liquid

---

### Task 1: Scaffold Workspace and Shared Tooling

**Files:**
- Create: `package.json`
- Create: `pnpm-workspace.yaml`
- Create: `frontend/package.json`
- Create: `backend/package.json`
- Create: `frontend/tsconfig.json`
- Create: `backend/tsconfig.json`
- Create: `README.md`

- [ ] **Step 1: Write the failing structural verification**

```bash
test -f package.json && test -f pnpm-workspace.yaml && test -f frontend/package.json && test -f backend/package.json
```

Expected: command exits non-zero because the files do not exist yet.

- [ ] **Step 2: Run structural verification to confirm RED**

Run: `test -f package.json && test -f pnpm-workspace.yaml && test -f frontend/package.json && test -f backend/package.json`
Expected: FAIL with exit code `1`

- [ ] **Step 3: Create the minimal workspace files**

```json
{
  "name": "product-badge-manager",
  "private": true,
  "packageManager": "pnpm@10.5.2",
  "scripts": {
    "dev": "pnpm --parallel --filter backend --filter frontend dev",
    "build": "pnpm -r build",
    "test": "pnpm -r test",
    "lint": "pnpm -r lint"
  }
}
```

```yaml
packages:
  - frontend
  - backend
```

- [ ] **Step 4: Run structural verification to confirm GREEN**

Run: `test -f package.json && test -f pnpm-workspace.yaml && test -f frontend/package.json && test -f backend/package.json`
Expected: PASS with exit code `0`

- [ ] **Step 5: Commit**

```bash
git add package.json pnpm-workspace.yaml frontend/package.json backend/package.json frontend/tsconfig.json backend/tsconfig.json README.md
git commit -m "chore: scaffold product badge manager workspace"
```

### Task 2: Build and Test the Backend Shopify Product Flow

**Files:**
- Create: `backend/src/main.ts`
- Create: `backend/src/app.module.ts`
- Create: `backend/src/config/env.ts`
- Create: `backend/src/shopify/shopify.client.ts`
- Create: `backend/src/products/products.controller.ts`
- Create: `backend/src/products/products.service.ts`
- Create: `backend/src/products/products.types.ts`
- Create: `backend/test/products.service.spec.ts`
- Create: `backend/test/products.controller.spec.ts`

- [ ] **Step 1: Write the failing backend tests**

```ts
it('maps Shopify products into the API shape', async () => {
  const result = await service.getProducts(10);
  expect(result[0]).toEqual({
    id: 'gid://shopify/Product/1',
    title: 'Classic Tee',
    handle: 'classic-tee',
    status: 'ACTIVE',
    updatedAt: '2026-04-20T01:02:03Z',
    badgeLabel: 'Featured',
  });
});

it('throws when Shopify returns metafield user errors', async () => {
  await expect(service.setBadgeLabel('gid://shopify/Product/1', 'Featured')).rejects.toThrow(
    'Badge update failed: badge is invalid',
  );
});
```

- [ ] **Step 2: Run backend tests to confirm RED**

Run: `pnpm --dir backend test -- --runInBand`
Expected: FAIL because the product service/controller files do not exist yet.

- [ ] **Step 3: Implement minimal backend modules**

```ts
export type ProductListItem = {
  id: string;
  title: string;
  handle: string;
  status: string;
  updatedAt: string;
  badgeLabel: string;
};

export type BadgeUpdateBody = {
  value: string;
};
```

```ts
async getProducts(first: number): Promise<ProductListItem[]> {
  const data = await this.shopifyClient.request<ProductsQueryResult>(PRODUCTS_QUERY, { first });

  return data.products.edges.map(({ node }) => ({
    id: node.id,
    title: node.title,
    handle: node.handle,
    status: node.status,
    updatedAt: node.updatedAt,
    badgeLabel: node.metafield?.value ?? '',
  }));
}

async setBadgeLabel(productId: string, value: string): Promise<{ badgeLabel: string }> {
  const trimmed = value.trim();
  const data = await this.shopifyClient.request<SetBadgeLabelResult>(SET_BADGE_LABEL_MUTATION, {
    metafields: [
      {
        ownerId: productId,
        namespace: 'custom',
        key: 'badge_label',
        type: 'single_line_text_field',
        value: trimmed,
      },
    ],
  });

  const userError = data.metafieldsSet.userErrors[0];
  if (userError) {
    throw new BadRequestException(`Badge update failed: ${userError.message}`);
  }

  return { badgeLabel: trimmed };
}
```

- [ ] **Step 4: Run backend tests to confirm GREEN**

Run: `pnpm --dir backend test -- --runInBand`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add backend
git commit -m "feat: add Shopify badge product API"
```

### Task 3: Build the React Admin UI

**Files:**
- Create: `frontend/index.html`
- Create: `frontend/src/main.tsx`
- Create: `frontend/src/App.tsx`
- Create: `frontend/src/index.css`
- Create: `frontend/src/components/product-list.tsx`
- Create: `frontend/src/components/product-card.tsx`
- Create: `frontend/src/components/product-badge-form.tsx`
- Create: `frontend/src/components/status-banner.tsx`
- Create: `frontend/src/components/ui/button.tsx`
- Create: `frontend/src/components/ui/card.tsx`
- Create: `frontend/src/components/ui/input.tsx`
- Create: `frontend/src/components/ui/badge.tsx`
- Create: `frontend/src/components/ui/alert.tsx`
- Create: `frontend/src/components/ui/skeleton.tsx`
- Create: `frontend/src/lib/api.ts`
- Create: `frontend/src/lib/utils.ts`
- Create: `frontend/src/types/products.ts`
- Create: `frontend/src/App.test.tsx`

- [ ] **Step 1: Write the failing frontend tests**

```tsx
it('shows loaded products and saves only the active product row', async () => {
  render(<App />);

  expect(await screen.findByText('Classic Tee')).toBeInTheDocument();
  expect(screen.getByDisplayValue('Featured')).toBeInTheDocument();

  await userEvent.clear(screen.getByLabelText('Badge label for Classic Tee'));
  await userEvent.type(screen.getByLabelText('Badge label for Classic Tee'), 'Limited');
  await userEvent.click(screen.getByRole('button', { name: 'Save' }));

  expect(await screen.findByText('Saved')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run frontend tests to confirm RED**

Run: `pnpm --dir frontend test -- --run`
Expected: FAIL because the React app and test setup do not exist yet.

- [ ] **Step 3: Implement the minimal UI**

```tsx
function App() {
  const [products, setProducts] = useState<ProductListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState<string | null>(null);

  useEffect(() => {
    void loadProducts();
  }, []);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#f7f2e8,_#f2ebe0_45%,_#eadfce_100%)] text-stone-900">
      <AppShell>
        <StatusBanner message={pageError} />
        <ProductList products={products} loading={loading} onSave={handleSave} />
      </AppShell>
    </main>
  );
}
```

- [ ] **Step 4: Run frontend tests to confirm GREEN**

Run: `pnpm --dir frontend test -- --run`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add frontend
git commit -m "feat: add product badge admin ui"
```

### Task 4: Add Liquid Demo Files and Portfolio README

**Files:**
- Create: `theme/snippets/product-badge.liquid`
- Create: `theme/sections/product-badge-demo.liquid`
- Modify: `README.md`

- [ ] **Step 1: Write the failing documentation and theme verification**

```bash
test -f theme/snippets/product-badge.liquid && test -f theme/sections/product-badge-demo.liquid && rg -n "custom.badge_label|Shopify Admin GraphQL|React|Tailwind|Liquid" README.md
```

Expected: FAIL because the files and documentation content do not exist yet.

- [ ] **Step 2: Run verification to confirm RED**

Run: `test -f theme/snippets/product-badge.liquid && test -f theme/sections/product-badge-demo.liquid && rg -n "custom.badge_label|Shopify Admin GraphQL|React|Tailwind|Liquid" README.md`
Expected: FAIL

- [ ] **Step 3: Add the theme snippet, section, and README**

```liquid
{% comment %}
  Demo badge managed by the React admin UI through Shopify Admin GraphQL.
{% endcomment %}

{% assign badge_label = product.metafields.custom.badge_label.value | strip %}
{% if badge_label != blank %}
  <span class="product-badge">{{ badge_label }}</span>
{% endif %}
```

- [ ] **Step 4: Run verification to confirm GREEN**

Run: `test -f theme/snippets/product-badge.liquid && test -f theme/sections/product-badge-demo.liquid && rg -n "custom.badge_label|Shopify Admin GraphQL|React|Tailwind|Liquid" README.md`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add theme README.md
git commit -m "docs: add storefront demo and portfolio readme"
```

### Task 5: Full Verification

**Files:**
- Verify only

- [ ] **Step 1: Install dependencies**

Run: `pnpm install`
Expected: workspace dependencies install successfully.

- [ ] **Step 2: Run backend tests**

Run: `pnpm --dir backend test -- --runInBand`
Expected: PASS

- [ ] **Step 3: Run frontend tests**

Run: `pnpm --dir frontend test -- --run`
Expected: PASS

- [ ] **Step 4: Run workspace build**

Run: `pnpm build`
Expected: PASS

- [ ] **Step 5: Commit final verification-ready changes**

```bash
git add .
git commit -m "feat: complete product badge manager sample"
```
