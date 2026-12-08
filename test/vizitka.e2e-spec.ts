import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { VizitkaModule } from '../src/vizitka/vizitka.module.js';

describe('VizitkaController (e2e)', () => {
  let mockApp: INestApplication<App>;

  beforeEach(async () => {
    const mockVizitkaModule: TestingModule = await Test.createTestingModule({
      imports: [VizitkaModule],
    }).compile();

    mockApp = mockVizitkaModule.createNestApplication();
    await mockApp.init();
  });

  it('/vizitka/seed (GET)', async () => {
    const res = await request(mockApp.getHttpServer())
      .get('/vizitka/seed')
      .expect(200);
    expect(res.text).toContain('Seed completed');
  }, 20_000);

  afterEach(async () => {
    await mockApp.close();
  });
});
