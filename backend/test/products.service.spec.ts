import { BadRequestException } from '@nestjs/common';
import { ProductsService } from '../src/products/products.service';

describe('ProductsService', () => {
  it('maps Shopify products into the API shape', async () => {
    const service = new ProductsService({
      request: jest.fn().mockResolvedValue({
        products: {
          edges: [
            {
              node: {
                id: 'gid://shopify/Product/1',
                title: 'Classic Tee',
                handle: 'classic-tee',
                status: 'ACTIVE',
                updatedAt: '2026-04-20T01:02:03Z',
                metafield: {
                  value: 'Featured',
                },
              },
            },
          ],
        },
      }),
    });

    await expect(service.getProducts(10)).resolves.toEqual([
      {
        id: 'gid://shopify/Product/1',
        title: 'Classic Tee',
        handle: 'classic-tee',
        status: 'ACTIVE',
        updatedAt: '2026-04-20T01:02:03Z',
        badgeLabel: 'Featured',
      },
    ]);
  });

  it('throws when Shopify returns metafield user errors', async () => {
    const service = new ProductsService({
      request: jest.fn().mockResolvedValue({
        metafieldsSet: {
          userErrors: [{ field: ['value'], message: 'badge is invalid' }],
          metafields: [],
        },
      }),
    });

    await expect(service.setBadgeLabel('gid://shopify/Product/1', 'Featured')).rejects.toEqual(
      new BadRequestException('Badge update failed: badge is invalid'),
    );
  });
});
