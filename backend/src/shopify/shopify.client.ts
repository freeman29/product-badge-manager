import { Injectable, InternalServerErrorException } from '@nestjs/common';

export type ShopifyConfig = {
  shop: string;
  accessToken: string;
  apiVersion: string;
};

@Injectable()
export class ShopifyClient {
  constructor(private readonly config: ShopifyConfig) {}

  async request<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
    const response = await fetch(
      `https://${this.config.shop}/admin/api/${this.config.apiVersion}/graphql.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': this.config.accessToken,
        },
        body: JSON.stringify({ query, variables }),
      },
    );

    if (!response.ok) {
      throw new InternalServerErrorException(`Shopify request failed with ${response.status}`);
    }

    const payload = (await response.json()) as {
      data?: T;
      errors?: Array<{ message: string }>;
    };

    if (payload.errors?.length) {
      throw new InternalServerErrorException(payload.errors[0].message);
    }

    if (!payload.data) {
      throw new InternalServerErrorException('Shopify response did not include data');
    }

    return payload.data;
  }
}
