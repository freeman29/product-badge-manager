"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEnv = getEnv;
function getEnv(env = process.env) {
    return {
        shopifyShop: env.SHOPIFY_SHOP ?? '',
        shopifyAccessToken: env.SHOPIFY_ACCESS_TOKEN ?? '',
        shopifyApiVersion: env.SHOPIFY_API_VERSION ?? '2025-10',
        port: Number.parseInt(env.PORT ?? '3001', 10),
    };
}
//# sourceMappingURL=env.js.map