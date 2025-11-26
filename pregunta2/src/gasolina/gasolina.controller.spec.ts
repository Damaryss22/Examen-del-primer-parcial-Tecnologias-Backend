import { Test, TestingModule } from '@nestjs/testing';
import { GasolinaController } from './gasolina.controller';
import { GasolinaService } from './gasolina.service';

describe('GasolinaController', () => {
  let controller: GasolinaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GasolinaController],
      providers: [GasolinaService],
    }).compile();

    controller = module.get<GasolinaController>(GasolinaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
