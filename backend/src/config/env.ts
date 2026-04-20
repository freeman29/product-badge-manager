export type AppEnv = {
  shopifyShop: string;
  shopifyAccessToken: string;
  shopifyApiVersion: string;
  port: number;
};

export function getEnv(env = process.env): AppEnv {
  return {
    shopifyShop: env.SHOPIFY_SHOP ?? '',
    shopifyAccessToken: env.SHOPIFY_ACCESS_TOKEN ?? '',
    shopifyApiVersion: env.SHOPIFY_API_VERSION ?? '2025-10',
    port: Number.parseInt(env.PORT ?? '3001', 10),
  };
}
