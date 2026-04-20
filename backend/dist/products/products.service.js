"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = exports.SHOPIFY_CLIENT = void 0;
const common_1 = require("@nestjs/common");
exports.SHOPIFY_CLIENT = 'SHOPIFY_CLIENT';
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
let ProductsService = class ProductsService {
    constructor(shopifyClient) {
        this.shopifyClient = shopifyClient;
    }
    async getProducts(first) {
        const data = await this.shopifyClient.request(PRODUCTS_QUERY, { first });
        return data.products.edges.map(({ node }) => ({
            id: node.id,
            title: node.title,
            handle: node.handle,
            status: node.status,
            updatedAt: node.updatedAt,
            badgeLabel: node.metafield?.value ?? '',
        }));
    }
    async setBadgeLabel(productId, value) {
        const trimmed = value.trim();
        const data = await this.shopifyClient.request(SET_BADGE_LABEL_MUTATION, {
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
            throw new common_1.BadRequestException(`Badge update failed: ${userError.message}`);
        }
        return { badgeLabel: trimmed };
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(exports.SHOPIFY_CLIENT)),
    __metadata("design:paramtypes", [Object])
], ProductsService);
//# sourceMappingURL=products.service.js.map