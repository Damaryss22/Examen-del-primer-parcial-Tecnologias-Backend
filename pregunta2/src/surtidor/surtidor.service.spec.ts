import { Test, TestingModule } from '@nestjs/testing';
import { SurtidorService } from './surtidor.service';

describe('SurtidorService', () => {
  let service: SurtidorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SurtidorService],
    }).compile();

    service = module.get<SurtidorService>(SurtidorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
