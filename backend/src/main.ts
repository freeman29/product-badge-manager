import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { getEnv } from './config/env';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  const env = getEnv();
  await app.listen(env.port);
}

void bootstrap();
