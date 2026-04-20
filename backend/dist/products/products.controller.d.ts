import type { BadgeUpdateBody, ProductListItem, ProductsServiceLike } from './products.types';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsServiceLike);
    getProducts(first?: string): Promise<ProductListItem[]>;
    updateBadgeLabel(productId: string, body: BadgeUpdateBody): Promise<{
        badgeLabel: string;
    }>;
}
