import { Module } from '@nestjs/common';
import { getEnv } from './config/env';
import { ProductsController } from './products/products.controller';
import { ProductsService, SHOPIFY_CLIENT } from './products/products.service';
import { ShopifyClient } from './shopify/shopify.client';

@Module({
  controllers: [ProductsController],
  providers: [
    ProductsService,
    {
      provide: SHOPIFY_CLIENT,
      useFactory: () => {
        const env = getEnv();
        return new ShopifyClient({
          shop: env.shopifyShop,
          accessToken: env.shopifyAccessToken,
          apiVersion: env.shopifyApiVersion,
        });
      },
    },
  ],
})
export class AppModule {}
