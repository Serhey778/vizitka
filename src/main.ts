import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  app.enableShutdownHooks();
  //app.enableCsrfProtection();
  await app.listen(process.env.PORT ?? 3000);
  console.log('start server');
}
await bootstrap();
