import { Test, TestingModule } from '@nestjs/testing';
import { PrismaModule } from '../prisma-module/prisma.module.js';
import { VizitkaController } from './vizitka.controller.js';
import { VizitkaService } from './vizitka.service.js';

describe('VizitkaController', () => {
  let mockVizitkaController: VizitkaController;

  beforeEach(async () => {
    const mockModule: TestingModule = await Test.createTestingModule({
      imports: [PrismaModule],
      controllers: [VizitkaController],
      providers: [VizitkaService],
    }).compile();

    mockVizitkaController =
      mockModule.get<VizitkaController>(VizitkaController);
  });

  describe('/vizitka/seed', () => {
    it('The database should be overwritten with mock data, and upon success, it should send a message: "Seed completed"', async () => {
      await expect(mockVizitkaController.seedDB()).resolves.toContain(
        'Seed completed',
      );
    }, 20_000);
  });
});
