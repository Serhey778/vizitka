import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { VizitkaModule } from './vizitka/vizitka.module.js';
import { PrismaModule } from './prisma-module/prisma.module.js';
import { ProfileModule } from './vizitka/profile/profile.module.js';
import { ThrottlerModule } from '@nestjs/throttler';
import { ConfigModule } from '@nestjs/config';
describe('AppController', () => {
  let mockAppController: AppController;

  beforeEach(async () => {
    const mockAppModule: TestingModule = await Test.createTestingModule({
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
    }).compile();

    mockAppController = mockAppModule.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return "To run ApolloSandbox, navigate to the path:"', () => {
      expect(mockAppController.startApp()).toContain(
        'To run ApolloSandbox, navigate to the path:',
      );
    });
  });
});
