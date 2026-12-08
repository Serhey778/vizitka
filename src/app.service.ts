import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma-module/prisma.service.js';
@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}
  startApp(): string {
    return `
    <!doctype html>
    <html lang="ru">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Главная</title>
        <style>
          * {
            box-sizing: border-box;
          }

          body {
            min-height: 100vh;
            margin: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: Arial, sans-serif;
            text-align: center;
            background: #b9c8d7;
          }

          main {
          padding: 1.5rem 2rem;
            border: 2px solid #333;
            border-radius: 12px;
            background: #fff;
            padding: 2rem;
          }
        </style>
      </head>
      <body>
        <main>
          <p>
            To run ApolloSandbox, navigate to the path:
            <a href="/vizitka">/vizitka</a>
          </p>
           <p>
           To initiate the seeding of the database with mock data, navigate to the path:
            <a href="/vizitka/seed">/vizitka/seed</a>
          </p>
        </main>
      </body>
    </html>
  `;
  }
}
