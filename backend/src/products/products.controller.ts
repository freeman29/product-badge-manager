import {
  Body,
  Controller,
  Get,
  Param,
  Put,
  Query,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import type {
  BadgeUpdateBody,
  ProductListItem,
} from './products.types';

@Controller('/api/products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  async getProducts(@Query('first') first = '10'): Promise<ProductListItem[]> {
    const parsed = Number.parseInt(first, 10);
    return this.productsService.getProducts(Number.isNaN(parsed) ? 10 : parsed);
  }

  @Put(':id/badge')
  async updateBadgeLabel(
    @Param('id') productId: string,
    @Body() body: BadgeUpdateBody,
  ): Promise<{ badgeLabel: string }> {
    return this.productsService.setBadgeLabel(productId, body.value ?? '');
  }
}
