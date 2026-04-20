import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import type {
  ProductListItem,
  ProductsQueryResult,
  SetBadgeLabelResult,
  ShopifyClientLike,
} from './products.types';

export const SHOPIFY_CLIENT = 'SHOPIFY_CLIENT';

const PRODUCTS_QUERY = `
  query ProductsQuery($first: Int!) {
    products(first: $first, sortKey: UPDATED_AT, reverse: true) {
      edges {
        node {
          id
          title
          handle
          status
          updatedAt
          metafield(namespace: "custom", key: "badge_label") {
            value
          }
        }
      }
    }
  }
`;

const SET_BADGE_LABEL_MUTATION = `
  mutation SetBadgeLabel($metafields: [MetafieldsSetInput!]!) {
    metafieldsSet(metafields: $metafields) {
      metafields {
        id
        namespace
        key
        value
      }
      userErrors {
        field
        message
      }
    }
  }
`;

@Injectable()
export class ProductsService {
  constructor(
    @Inject(SHOPIFY_CLIENT) private readonly shopifyClient: ShopifyClientLike,
  ) {}

  async getProducts(first: number): Promise<ProductListItem[]> {
    const data = await this.shopifyClient.request<ProductsQueryResult>(PRODUCTS_QUERY, { first });

    return data.products.edges.map(({ node }) => ({
      id: node.id,
      title: node.title,
      handle: node.handle,
      status: node.status,
      updatedAt: node.updatedAt,
      badgeLabel: node.metafield?.value ?? '',
    }));
  }

  async setBadgeLabel(productId: string, value: string): Promise<{ badgeLabel: string }> {
    const trimmed = value.trim();
    const data = await this.shopifyClient.request<SetBadgeLabelResult>(SET_BADGE_LABEL_MUTATION, {
      metafields: [
        {
          ownerId: productId,
          namespace: 'custom',
          key: 'badge_label',
          type: 'single_line_text_field',
          value: trimmed,
        },
      ],
    });

    const userError = data.metafieldsSet.userErrors[0];
    if (userError) {
      throw new BadRequestException(`Badge update failed: ${userError.message}`);
    }

    return { badgeLabel: trimmed };
  }
}
