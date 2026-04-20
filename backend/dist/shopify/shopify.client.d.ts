export type ShopifyConfig = {
    shop: string;
    accessToken: string;
    apiVersion: string;
};
export declare class ShopifyClient {
    private readonly config;
    constructor(config: ShopifyConfig);
    request<T>(query: string, variables?: Record<string, unknown>): Promise<T>;
}
