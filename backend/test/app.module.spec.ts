import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';

describe('AppModule', () => {
  it('creates the application context', async () => {
    const app = await NestFactory.createApplicationContext(AppModule, {
      logger: false,
    });

    await app.close();
  });
});
