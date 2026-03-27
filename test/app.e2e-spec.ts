import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from './../src/app.module';
const request = require('supertest');

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/receipts/random (GET) without api key should fail', () => {
    return request(app.getHttpServer())
      .get('/receipts/random')
      .expect(401);
  });

  it('/receipts/random (GET) with api key should succeed and return pdf buffer', async () => {
    const response = await request(app.getHttpServer())
      .get('/receipts/random')
      .set('x-api-key', 'test-n8n-secret-key')
      .expect(200);

    expect(response.headers['content-type']).toBe('application/pdf');
    expect(response.body).toBeInstanceOf(Buffer);
  });

  it('/receipts/random/image (GET) without api key should fail', () => {
    return request(app.getHttpServer())
      .get('/receipts/random/image')
      .expect(401);
  });

  it('/receipts/random/image (GET) with api key should succeed and return jpg buffer', async () => {
    const response = await request(app.getHttpServer())
      .get('/receipts/random/image')
      .set('x-api-key', 'test-n8n-secret-key')
      .expect(200);

    expect(response.headers['content-type']).toBe('image/jpeg');
    expect(response.body).toBeInstanceOf(Buffer);
  });
});
