import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { VizitkaModule } from './vizitka/vizitka.module.js';
import { PrismaModule } from './prisma-module/prisma.module.js';
import { ProfileModule } from './vizitka/profile/profile.module.js';
@Module({
  imports: [VizitkaModule, PrismaModule, ProfileModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
