import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma-module/prisma.service.js';
@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}
  getHello(): string {
    return 'To run ApolloSandbox, you need to follow the path "/vizitka"';
  }
}
