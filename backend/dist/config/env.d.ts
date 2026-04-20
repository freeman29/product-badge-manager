export type AppEnv = {
    shopifyShop: string;
    shopifyAccessToken: string;
    shopifyApiVersion: string;
    port: number;
};
export declare function getEnv(env?: NodeJS.ProcessEnv): AppEnv;
