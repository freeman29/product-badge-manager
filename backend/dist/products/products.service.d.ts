import type { ProductListItem, ShopifyClientLike } from './products.types';
export declare const SHOPIFY_CLIENT = "SHOPIFY_CLIENT";
export declare class ProductsService {
    private readonly shopifyClient;
    constructor(shopifyClient: ShopifyClientLike);
    getProducts(first: number): Promise<ProductListItem[]>;
    setBadgeLabel(productId: string, value: string): Promise<{
        badgeLabel: string;
    }>;
}
