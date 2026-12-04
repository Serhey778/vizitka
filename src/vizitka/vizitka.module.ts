import { Module } from '@nestjs/common';
import { VizitkaController } from './vizitka.controller.js';
import { VizitkaService } from './vizitka.service.js';
@Module({
  controllers: [VizitkaController],
  providers: [VizitkaService],
})
export class VizitkaModule {}
