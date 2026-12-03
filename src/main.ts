import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

export const config = {
  includeFiles: 'dist/schema.graphql', // или другие необходимые вам настройки
};
async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  app.enableShutdownHooks();
  app.enableCsrfProtection();
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
