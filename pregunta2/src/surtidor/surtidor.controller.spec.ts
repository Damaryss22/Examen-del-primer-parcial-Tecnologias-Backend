import { Test, TestingModule } from '@nestjs/testing';
import { SurtidorController } from './surtidor.controller';
import { SurtidorService } from './surtidor.service';

describe('SurtidorController', () => {
  let controller: SurtidorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SurtidorController],
      providers: [SurtidorService],
    }).compile();

    controller = module.get<SurtidorController>(SurtidorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
