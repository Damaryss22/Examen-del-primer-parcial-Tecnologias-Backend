import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Surtidor } from './entities/surtidor.entity';
import { CreateSurtidorDto } from './dto/create-surtidor.dto';
import { UpdateSurtidorDto } from './dto/update-surtidor.dto';

@Injectable()
export class SurtidorService {
  constructor(
    @InjectRepository(Surtidor)
    private readonly surtidorRepository: Repository<Surtidor>,
  ) {}

  create(dto: CreateSurtidorDto) {
    const nuevo = this.surtidorRepository.create(dto);
    return this.surtidorRepository.save(nuevo);
  }

  findAll() {
    return this.surtidorRepository.find();
  }

  findOne(id: number) {
    return this.surtidorRepository.findOne({ where: { id } });
  }

  update(id: number, dto: UpdateSurtidorDto) {
    return this.surtidorRepository.update(id, dto);
  }

  remove(id: number) {
    return this.surtidorRepository.delete(id);
  }
}
