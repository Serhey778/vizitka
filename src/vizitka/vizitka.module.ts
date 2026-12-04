import { Module } from '@nestjs/common';
import { VizitkaController } from './vizitka.controller.js';
import { VizitkaService } from './vizitka.service.js';
import { PrismaModule } from '../prisma-module/prisma.module.js';
@Module({
  imports: [PrismaModule],
  controllers: [VizitkaController],
  providers: [VizitkaService],
})
export class VizitkaModule {}
