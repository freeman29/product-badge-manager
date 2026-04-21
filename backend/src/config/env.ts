import * as fs from 'node:fs';
import * as path from 'node:path';
import { parse } from 'dotenv';

export type AppEnv = {
  shopifyShop: string;
  shopifyAccessToken: string;
  shopifyApiVersion: string;
  port: number;
};

function readBackendEnvFile(filePath = path.resolve(process.cwd(), '.env.backend')): Record<string, string> {
  let resolvedFilePath = filePath;

  if (!fs.existsSync(resolvedFilePath)) {
    let currentDir = process.cwd();
    while (true) {
      const candidate = path.join(currentDir, '.env.backend');
      if (fs.existsSync(candidate)) {
        resolvedFilePath = candidate;
        break;
      }

      const parentDir = path.dirname(currentDir);
      if (parentDir === currentDir) {
        return {};
      }

      currentDir = parentDir;
    }
  }

  if (!fs.existsSync(resolvedFilePath)) {
    return {};
  }

  return parse(fs.readFileSync(resolvedFilePath, 'utf8'));
}

export function getEnv(env = process.env): AppEnv {
  const fileEnv = readBackendEnvFile();
  const resolvedEnv = { ...fileEnv, ...env };

  return {
    shopifyShop: resolvedEnv.SHOPIFY_SHOP ?? '',
    shopifyAccessToken: resolvedEnv.SHOPIFY_ACCESS_TOKEN ?? '',
    shopifyApiVersion: resolvedEnv.SHOPIFY_API_VERSION ?? '2025-10',
    port: Number.parseInt(resolvedEnv.PORT ?? '3001', 10),
  };
}
