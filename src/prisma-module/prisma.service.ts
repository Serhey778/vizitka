import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client.js';
import { createSerializedAdapter } from './custom-prisma-pg-adapter.js';
import 'dotenv/config';
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    const connectionString = process.env['PRISMA_DATABASE_URL'] ?? '';

    const adapter = {
      adapterName: 'serialized-prisma-pg',
      provider: 'postgres' as const,
      connect: () => createSerializedAdapter(connectionString),
    };
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
