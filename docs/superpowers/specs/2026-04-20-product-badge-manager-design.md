# Product Badge Manager Design

## Overview

Product Badge Manager is a focused Shopify portfolio sample built to demonstrate a clean end-to-end metafield workflow:

- A React + Tailwind admin UI lists products and lets a merchant edit `custom.badge_label`
- A small NestJS backend calls Shopify Admin GraphQL with `fetch`
- Shopify Liquid renders the metafield on the storefront

The project is intentionally narrow in scope so a reviewer can understand it quickly. It is not intended to be a production-ready multi-tenant Shopify app. It is a compact, single-store demo with strong naming, clear boundaries, and a polished UI.

## Goals

- Demonstrate Shopify Liquid, Tailwind CSS, React, TypeScript, and Shopify Admin GraphQL
- Keep the implementation small enough to finish in one day
- Show a complete create, update, and clear workflow for `custom.badge_label`
- Make the repo easy for a recruiter or reviewer to scan in under a minute
- Favor readability and practical simplicity over features

## Non-Goals

- No database
- No multi-store support
- No embedded app auth flow beyond minimal demo requirements
- No background jobs, caching layer, or queueing
- No advanced filtering, pagination, or search
- No bulk editing workflow

## Architecture

The repository will contain three clear areas:

1. `frontend/` for the Vite React TypeScript app
2. `backend/` for the NestJS TypeScript API
3. `theme/` for Liquid storefront demo files

The frontend is responsible for presentation and per-product editing state. The backend is responsible for Shopify Admin GraphQL access and environment-based configuration. The theme folder demonstrates how the saved metafield is rendered on the storefront.

This separation keeps the Admin access token on the server, makes the GraphQL code reusable, and lets each layer communicate with a simple interface.

## Frontend Design

The frontend will be a single-page React app built with Vite, TypeScript, Tailwind CSS, and a restrained set of `shadcn/ui` primitives.

### Page structure

- Compact page header with project title and short explainer
- Status banner area for page-level errors or success messaging
- Product list area that renders loading, empty, error, or populated states

### Product row/card structure

Each product item will display:

- Product title
- Handle
- Status
- Updated timestamp
- Current badge label or an explicit empty state
- Input for editing the badge label
- Save button with per-item save state

### UI components

Expected components:

- `ProductList`
- `ProductCard`
- `ProductBadgeForm`
- `StatusBanner`

Expected shared UI building blocks:

- `Card`
- `Input`
- `Button`
- `Badge`
- `Alert`
- `Skeleton`

Tailwind will provide page layout, spacing, typography, color variables, and state styling. `shadcn/ui` will be used selectively so the UI feels finished without bloating the sample.

### Frontend states

The frontend must support:

- Initial loading state while products load
- Empty state when no products are returned
- Recoverable page-level error state if the initial fetch fails
- Per-product saving state during badge updates
- Per-product success feedback after a successful save
- Per-product error feedback when save fails

Only the product currently being saved should be blocked. Other products remain editable.

## Backend Design

The backend will be a compact NestJS app with clear module boundaries and minimal surface area.

### Backend modules

- `app` module for bootstrap
- `products` module for HTTP endpoints and product-related orchestration
- `shopify` module or `lib` area for the reusable Admin GraphQL client
- `config` usage for environment validation and access

### Backend endpoints

- `GET /api/products?first=10`
- `PUT /api/products/:id/badge`

The `GET` endpoint returns a frontend-friendly product list shape. The `PUT` endpoint accepts a small request body:

```json
{
  "value": "Featured"
}
```

An empty string means the badge should be cleared.

### Shopify Admin GraphQL client

The reusable TypeScript client will:

- Use native `fetch`
- Read `SHOPIFY_SHOP`, `SHOPIFY_ACCESS_TOKEN`, and `SHOPIFY_API_VERSION` from environment variables
- Send requests to the Shopify Admin GraphQL endpoint
- Throw clear errors for non-2xx HTTP responses
- Throw clear errors for top-level GraphQL errors
- Surface mutation `userErrors` clearly
- Return typed data where practical

The client will not know about UI concerns. It only handles request execution and response validation.

### Product service behavior

The product service will expose two focused operations:

- `getProducts(first: number)`
- `setBadgeLabel(productId: string, value: string)`

`getProducts` will query the first 10 products sorted by `UPDATED_AT` descending and map the response into a simplified shape:

- `id`
- `title`
- `handle`
- `status`
- `updatedAt`
- `badgeLabel`

`setBadgeLabel` will call `metafieldsSet` using:

- `namespace: "custom"`
- `key: "badge_label"`
- `type: "single_line_text_field"`

If the incoming value is empty after trimming, the service will clear the metafield by setting its value to an empty string for the demo workflow. The README will explain this behavior clearly.

## GraphQL Operations

### Products query

```graphql
query ProductsQuery($first: Int!) {
  products(first: $first, sortKey: UPDATED_AT, reverse: true) {
    edges {
      node {
        id
        title
        handle
        status
        updatedAt
        metafield(namespace: "custom", key: "badge_label") {
          value
        }
      }
    }
  }
}
```

### Metafield update mutation

```graphql
mutation SetBadgeLabel($metafields: [MetafieldsSetInput!]!) {
  metafieldsSet(metafields: $metafields) {
    metafields {
      id
      namespace
      key
      value
    }
    userErrors {
      field
      message
    }
  }
}
```

## Data Flow

1. The React app loads and requests `GET /api/products?first=10`
2. The NestJS backend calls Shopify Admin GraphQL and returns a simplified product list
3. The user edits a badge value for a single product
4. The React app sends `PUT /api/products/:id/badge`
5. The NestJS backend calls `metafieldsSet`
6. The response updates local UI state and shows success or error feedback
7. Liquid reads `product.metafields.custom.badge_label` and renders the badge on the storefront

This flow demonstrates a clean boundary between React, server-side Shopify integration, and storefront Liquid rendering.

## Liquid Design

The theme files will live under:

- `theme/snippets/product-badge.liquid`
- `theme/sections/product-badge-demo.liquid`

### Snippet behavior

The snippet will:

- Read `product.metafields.custom.badge_label`
- Render simple badge markup only when the metafield exists and has content
- Include a short file comment noting that the value is managed by the React app through Shopify Admin GraphQL

### Section behavior

The section will:

- Be usable on a product template for demonstration
- Render the current product through the snippet
- Include a short comment explaining the demo purpose
- Keep the markup intentionally small and easy to scan

## Folder Structure

```text
product-badge-manager/
  backend/
    src/
      app.module.ts
      main.ts
      products/
      shopify/
      common/
    test/
  frontend/
    src/
      components/
      lib/
      types/
      theme/
      App.tsx
      main.tsx
    public/
  theme/
    snippets/
      product-badge.liquid
    sections/
      product-badge-demo.liquid
  docs/
    superpowers/
      specs/
  README.md
```

The exact file names may shift slightly during implementation, but the top-level separation and intent should remain the same.

## Error Handling

The project should make failures obvious and readable:

- Initial product fetch errors show a page-level error state with retry affordance
- Save failures show per-product feedback without collapsing the whole page
- Shopify HTTP, GraphQL, and mutation `userErrors` are normalized into clear server-side exceptions
- Frontend error messages stay concise and demo-friendly

## Testing and Verification Scope

This is a small portfolio sample, so verification will stay focused:

- Backend tests for the product service or controller behavior around response mapping and mutation error handling
- Frontend tests for core UI states if setup remains lightweight
- Manual verification of the end-to-end flow using a Shopify store and metafield updates
- Final smoke check that Liquid files align with the saved metafield shape

If time pressure makes full automated coverage unrealistic, the project should still include enough verification to demonstrate discipline without turning into a testing showcase.

## Environment Variables

The project will require:

- `SHOPIFY_SHOP`
- `SHOPIFY_ACCESS_TOKEN`
- `SHOPIFY_API_VERSION`
- `PORT`

The backend will also expose or document any frontend API base URL needs if the dev setup requires them, but configuration should remain minimal.

## README Expectations

The README will explain:

- What the project is
- Why it exists as a focused portfolio sample
- Feature summary
- Tech stack
- Where React is used
- Where Tailwind is used
- Where Shopify Admin GraphQL is used
- Where Liquid is used
- Setup steps
- Required environment variables
- Screenshots section placeholder
- The metafield workflow from admin edit to storefront render

The README should read like a deliberate portfolio artifact rather than a generated setup guide.

## Implementation Principles

- Prefer simple functions and explicit names
- Keep controller logic thin
- Keep Shopify query and mutation definitions close to the service or client that uses them
- Minimize comments and keep only the ones that add real context
- Avoid generic abstractions that only save a few lines
- Remove dead code and naming drift before finishing
- Keep the repo small, coherent, and GitHub-ready

## Risks and Mitigations

### Risk: Too much framework setup for a one-day project

Mitigation: Keep NestJS modular but minimal, avoid extra libraries, and limit the API surface to two endpoints.

### Risk: UI starts looking like a tutorial scaffold

Mitigation: Use a restrained visual direction, strong spacing, and a small set of polished components rather than adding more features.

### Risk: Demo behavior around clearing the metafield is ambiguous

Mitigation: Treat empty input as clearing the badge and document that behavior clearly in both the UI copy and README.

## Success Criteria

The project is successful if a reviewer can infer this within a minute:

“This is a focused Shopify sample project where a React + Tailwind admin UI updates a product metafield through Shopify Admin GraphQL, and Liquid renders that metafield on the storefront.”
