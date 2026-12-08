import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let mockApp: INestApplication<App>;

  beforeEach(async () => {
    const mockAppModule: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    mockApp = mockAppModule.createNestApplication();
    await mockApp.init();
  });

  it('/ (GET)', async () => {
    const res = await request(mockApp.getHttpServer()).get('/').expect(200);
    expect(res.text).toContain('To run ApolloSandbox, navigate to the path:');
  });

  afterEach(async () => {
    await mockApp.close();
  });
});
