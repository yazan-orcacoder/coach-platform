import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  let controller: HealthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('returns an ok status payload', () => {
    const result = controller.getHealth();

    expect(result).toEqual(
      expect.objectContaining({
        status: 'ok',
        service: 'my-coach-api',
      }),
    );
    expect(result.timestamp).toBeDefined();
  });
});
