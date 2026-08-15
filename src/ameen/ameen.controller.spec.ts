import { Test, TestingModule } from '@nestjs/testing';
import { AmeenController } from './ameen.controller';

describe('AmeenController', () => {
  let controller: AmeenController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AmeenController],
    }).compile();

    controller = module.get<AmeenController>(AmeenController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
