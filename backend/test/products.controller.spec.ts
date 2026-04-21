import { ProductsService } from '../src/products/products.service';
import { ProductsController } from '../src/products/products.controller';
import type { ProductListItem } from '../src/products/products.types';

describe('ProductsController', () => {
  it('returns the first page of products', async () => {
    const product: ProductListItem = {
      id: 'gid://shopify/Product/1',
      title: 'Classic Tee',
      handle: 'classic-tee',
      status: 'ACTIVE',
      updatedAt: '2026-04-20T01:02:03Z',
      badgeLabel: 'Featured',
    };

    const controller = new ProductsController(
      {
        getProducts: jest.fn().mockResolvedValue([product]),
        setBadgeLabel: jest.fn(),
      } as unknown as ProductsService,
    );

    await expect(controller.getProducts('10')).resolves.toEqual([product]);
  });
});
