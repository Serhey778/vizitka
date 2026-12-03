import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';
import express from 'express';

// Создаём экземпляр Express заранее — Vercel будет использовать именно его
const server = express();

// Кэшируем промис инициализации, чтобы при "холодном старте" не создавать приложение повторно
let cachedApp: Promise<any> | null = null;

async function createApp() {
  const adapter = new ExpressAdapter(server);
  // Отключаем встроенный bodyParser, если используете GraphQL Apollo —
  // иначе возможны конфликты при обработке запросов
  const app = await NestFactory.create(AppModule, adapter, {
    cors: true,
    bodyParser: true, // для GraphQL обычно оставляем true, Apollo использует свой
  });

  app.enableShutdownHooks();
  // app.enableCsrfProtection();

  await app.init(); // ВАЖНО: init(), а не listen()
  return app;
}

// Инициализация (ленивая, один раз)
function getApp() {
  if (!cachedApp) {
    cachedApp = createApp();
  }
  return cachedApp;
}

// Vercel вызывает этот обработчик для каждого запроса
export default async function handler(req: any, res: any) {
  const app = await getApp();
  // Передаём запрос в Express-инстанс, которым управляет NestJS
  server(req, res);
}

// Локальная разработка: запускаем обычный listen только вне Vercel
if (!process.env.VERCEL) {
  (async () => {
    const app = await getApp();
    const port = process.env.PORT ?? 3000;
    await app.listen(port);
    console.log(`🚀 Application is running on: http://localhost:${port}`);
  })();
}
