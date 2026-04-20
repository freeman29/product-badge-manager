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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShopifyClient = void 0;
const common_1 = require("@nestjs/common");
let ShopifyClient = class ShopifyClient {
    constructor(config) {
        this.config = config;
    }
    async request(query, variables) {
        const response = await fetch(`https://${this.config.shop}/admin/api/${this.config.apiVersion}/graphql.json`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Shopify-Access-Token': this.config.accessToken,
            },
            body: JSON.stringify({ query, variables }),
        });
        if (!response.ok) {
            throw new common_1.InternalServerErrorException(`Shopify request failed with ${response.status}`);
        }
        const payload = (await response.json());
        if (payload.errors?.length) {
            throw new common_1.InternalServerErrorException(payload.errors[0].message);
        }
        if (!payload.data) {
            throw new common_1.InternalServerErrorException('Shopify response did not include data');
        }
        return payload.data;
    }
};
exports.ShopifyClient = ShopifyClient;
exports.ShopifyClient = ShopifyClient = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [Object])
], ShopifyClient);
//# sourceMappingURL=shopify.client.js.map