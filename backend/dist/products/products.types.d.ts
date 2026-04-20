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
export type ProductsQueryResult = {
    products: {
        edges: Array<{
            node: {
                id: string;
                title: string;
                handle: string;
                status: string;
                updatedAt: string;
                metafield: {
                    value: string;
                } | null;
            };
        }>;
    };
};
export type SetBadgeLabelResult = {
    metafieldsSet: {
        userErrors: Array<{
            field: string[];
            message: string;
        }>;
        metafields: Array<{
            id: string;
            namespace: string;
            key: string;
            value: string;
        }>;
    };
};
export interface ShopifyClientLike {
    request<T>(query: string, variables?: Record<string, unknown>): Promise<T>;
}
export interface ProductsServiceLike {
    getProducts(first: number): Promise<ProductListItem[]>;
    setBadgeLabel(productId: string, value: string): Promise<{
        badgeLabel: string;
    }>;
}
