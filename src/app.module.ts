import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { VizitkaModule } from './vizitka/vizitka.module.js';
import { PrismaModule } from './prisma-module/prisma.module.js';
import { ProfileModule } from './vizitka/profile/profile.module.js';
import { ThrottlerModule } from '@nestjs/throttler';
import { ConfigModule } from '@nestjs/config';
@Module({
  imports: [
    VizitkaModule,
    PrismaModule,
    ProfileModule,
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 20,
        },
      ],
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
