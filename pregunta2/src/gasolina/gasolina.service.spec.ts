import { Test, TestingModule } from '@nestjs/testing';
import { GasolinaService } from './gasolina.service';

describe('GasolinaService', () => {
  let service: GasolinaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GasolinaService],
    }).compile();

    service = module.get<GasolinaService>(GasolinaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
