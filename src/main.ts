import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import 'dotenv/config';
async function bootstrap() {
  console.log('start1');
  const app = await NestFactory.create(AppModule, { cors: true });
  console.log('start2');
  app.enableShutdownHooks();
  console.log('start3');
  //app.enableCsrfProtection();
  await app.listen(process.env.PORT ?? 3000);
  console.log('start server');
}
await bootstrap();
