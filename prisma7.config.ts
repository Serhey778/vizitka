import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts', // или 'node prisma/seed.js'
  },
  datasource: {
    url: process.env['VIZITKA_PRISMA_DATABASE_URL'],
  },
});
