# Product Badge Manager

Product Badge Manager is a focused Shopify portfolio sample that demonstrates a clean end-to-end metafield workflow:

- React powers a compact admin UI for editing product badge labels
- Tailwind CSS gives the interface a polished, intentional visual direction
- NestJS exposes a small API that talks to Shopify Admin GraphQL with `fetch`
- Liquid renders the saved metafield on the storefront

The project is intentionally narrow. It is a single-store demo meant to be scanned quickly by a reviewer, not a production-ready multi-tenant Shopify app.

## Feature Summary

- Load the 10 most recently updated Shopify products
- View each product's current `custom.badge_label` metafield value
- Save a new badge label per product without blocking the rest of the list
- Clear a badge by saving an empty value
- Render the same metafield in Shopify Liquid through a reusable snippet

## Tech Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS
- Backend: NestJS, TypeScript, Jest
- Storefront demo: Shopify Liquid
- API integration: Shopify Admin GraphQL

## Repo Layout

```text
frontend/  React + Tailwind admin UI
backend/   NestJS API for Shopify Admin GraphQL
theme/     Liquid snippet and section for storefront rendering
```

## Metafield Workflow

1. The React UI requests `GET /api/products?first=10`
2. The NestJS backend fetches Shopify product data through Shopify Admin GraphQL
3. The admin UI edits and saves a product badge value
4. The backend calls `metafieldsSet` for `custom.badge_label`
5. The Liquid snippet reads `product.metafields.custom.badge_label`
6. The storefront renders the badge if the metafield has content

An empty saved value is treated as clearing the badge for demo purposes.

## Environment Variables

Backend requires:

- `SHOPIFY_SHOP`
- `SHOPIFY_ACCESS_TOKEN`
- `SHOPIFY_API_VERSION`
- `PORT`

Example: [`.env.backend.example`](.env.backend.example)

Frontend supports:

- `VITE_API_BASE_URL` for pointing the UI at the backend during development

Example: [`.env.frontend.example`](.env.frontend.example)

## Setup

```bash
pnpm install
pnpm --dir backend dev
pnpm --dir frontend dev
```

Create local env files from the examples before starting the apps.

Open the frontend app, edit a badge label, and confirm the value appears through the Liquid demo files in your Shopify theme.

## Where Each Technology Shows Up

- React: [frontend/src/App.tsx](frontend/src/App.tsx) and product UI components
- Tailwind: [frontend/src/index.css](frontend/src/index.css) and class-based styling across `frontend/src/components`
- Shopify Admin GraphQL: [backend/src/products/products.service.ts](backend/src/products/products.service.ts)
- Liquid: [theme/snippets/product-badge.liquid](theme/snippets/product-badge.liquid) and [theme/sections/product-badge-demo.liquid](theme/sections/product-badge-demo.liquid)

## Screenshots

Add storefront and admin screenshots here after connecting the sample to a Shopify store.
