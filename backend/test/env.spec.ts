import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { getEnv } from '../src/config/env';

describe('getEnv', () => {
  it('loads backend env values from .env.backend when process env is empty', () => {
    const originalCwd = process.cwd();
    const originalEnv = {
      SHOPIFY_SHOP: process.env.SHOPIFY_SHOP,
      SHOPIFY_ACCESS_TOKEN: process.env.SHOPIFY_ACCESS_TOKEN,
      SHOPIFY_API_VERSION: process.env.SHOPIFY_API_VERSION,
      PORT: process.env.PORT,
    };

    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pbm-env-'));
    fs.writeFileSync(
      path.join(tempDir, '.env.backend'),
      [
        'SHOPIFY_SHOP=demo-store.myshopify.com',
        'SHOPIFY_ACCESS_TOKEN=demo-token',
        'SHOPIFY_API_VERSION=2025-10',
        'PORT=4010',
      ].join('\n'),
    );

    delete process.env.SHOPIFY_SHOP;
    delete process.env.SHOPIFY_ACCESS_TOKEN;
    delete process.env.SHOPIFY_API_VERSION;
    delete process.env.PORT;

    process.chdir(tempDir);

    try {
      expect(getEnv()).toEqual({
        shopifyShop: 'demo-store.myshopify.com',
        shopifyAccessToken: 'demo-token',
        shopifyApiVersion: '2025-10',
        port: 4010,
      });
    } finally {
      process.chdir(originalCwd);
      if (originalEnv.SHOPIFY_SHOP === undefined) delete process.env.SHOPIFY_SHOP;
      else process.env.SHOPIFY_SHOP = originalEnv.SHOPIFY_SHOP;
      if (originalEnv.SHOPIFY_ACCESS_TOKEN === undefined) delete process.env.SHOPIFY_ACCESS_TOKEN;
      else process.env.SHOPIFY_ACCESS_TOKEN = originalEnv.SHOPIFY_ACCESS_TOKEN;
      if (originalEnv.SHOPIFY_API_VERSION === undefined) delete process.env.SHOPIFY_API_VERSION;
      else process.env.SHOPIFY_API_VERSION = originalEnv.SHOPIFY_API_VERSION;
      if (originalEnv.PORT === undefined) delete process.env.PORT;
      else process.env.PORT = originalEnv.PORT;
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('loads backend env values from the repo root when the process runs inside backend/', () => {
    const originalCwd = process.cwd();
    const originalEnv = {
      SHOPIFY_SHOP: process.env.SHOPIFY_SHOP,
      SHOPIFY_ACCESS_TOKEN: process.env.SHOPIFY_ACCESS_TOKEN,
      SHOPIFY_API_VERSION: process.env.SHOPIFY_API_VERSION,
      PORT: process.env.PORT,
    };

    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pbm-env-'));
    const backendDir = path.join(tempDir, 'backend');
    fs.mkdirSync(backendDir);
    fs.writeFileSync(
      path.join(tempDir, '.env.backend'),
      [
        'SHOPIFY_SHOP=repo-root-store.myshopify.com',
        'SHOPIFY_ACCESS_TOKEN=repo-root-token',
        'SHOPIFY_API_VERSION=2025-10',
        'PORT=4020',
      ].join('\n'),
    );

    delete process.env.SHOPIFY_SHOP;
    delete process.env.SHOPIFY_ACCESS_TOKEN;
    delete process.env.SHOPIFY_API_VERSION;
    delete process.env.PORT;

    process.chdir(backendDir);

    try {
      expect(getEnv()).toEqual({
        shopifyShop: 'repo-root-store.myshopify.com',
        shopifyAccessToken: 'repo-root-token',
        shopifyApiVersion: '2025-10',
        port: 4020,
      });
    } finally {
      process.chdir(originalCwd);
      if (originalEnv.SHOPIFY_SHOP === undefined) delete process.env.SHOPIFY_SHOP;
      else process.env.SHOPIFY_SHOP = originalEnv.SHOPIFY_SHOP;
      if (originalEnv.SHOPIFY_ACCESS_TOKEN === undefined) delete process.env.SHOPIFY_ACCESS_TOKEN;
      else process.env.SHOPIFY_ACCESS_TOKEN = originalEnv.SHOPIFY_ACCESS_TOKEN;
      if (originalEnv.SHOPIFY_API_VERSION === undefined) delete process.env.SHOPIFY_API_VERSION;
      else process.env.SHOPIFY_API_VERSION = originalEnv.SHOPIFY_API_VERSION;
      if (originalEnv.PORT === undefined) delete process.env.PORT;
      else process.env.PORT = originalEnv.PORT;
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('parses quoted env values from .env.backend', () => {
    const originalCwd = process.cwd();
    const originalEnv = {
      SHOPIFY_SHOP: process.env.SHOPIFY_SHOP,
      SHOPIFY_ACCESS_TOKEN: process.env.SHOPIFY_ACCESS_TOKEN,
      SHOPIFY_API_VERSION: process.env.SHOPIFY_API_VERSION,
      PORT: process.env.PORT,
    };

    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pbm-env-'));
    fs.writeFileSync(
      path.join(tempDir, '.env.backend'),
      [
        'SHOPIFY_SHOP="quoted-store.myshopify.com"',
        'SHOPIFY_ACCESS_TOKEN="quoted-token"',
        'SHOPIFY_API_VERSION="2025-10"',
        'PORT="4030"',
      ].join('\n'),
    );

    delete process.env.SHOPIFY_SHOP;
    delete process.env.SHOPIFY_ACCESS_TOKEN;
    delete process.env.SHOPIFY_API_VERSION;
    delete process.env.PORT;

    process.chdir(tempDir);

    try {
      expect(getEnv()).toEqual({
        shopifyShop: 'quoted-store.myshopify.com',
        shopifyAccessToken: 'quoted-token',
        shopifyApiVersion: '2025-10',
        port: 4030,
      });
    } finally {
      process.chdir(originalCwd);
      if (originalEnv.SHOPIFY_SHOP === undefined) delete process.env.SHOPIFY_SHOP;
      else process.env.SHOPIFY_SHOP = originalEnv.SHOPIFY_SHOP;
      if (originalEnv.SHOPIFY_ACCESS_TOKEN === undefined) delete process.env.SHOPIFY_ACCESS_TOKEN;
      else process.env.SHOPIFY_ACCESS_TOKEN = originalEnv.SHOPIFY_ACCESS_TOKEN;
      if (originalEnv.SHOPIFY_API_VERSION === undefined) delete process.env.SHOPIFY_API_VERSION;
      else process.env.SHOPIFY_API_VERSION = originalEnv.SHOPIFY_API_VERSION;
      if (originalEnv.PORT === undefined) delete process.env.PORT;
      else process.env.PORT = originalEnv.PORT;
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });
});
