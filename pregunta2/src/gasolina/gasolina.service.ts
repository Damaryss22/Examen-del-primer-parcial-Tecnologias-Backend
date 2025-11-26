import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Gasolina } from './entities/gasolina.entity';
import { CreateGasolinaDto } from './dto/create-gasolina.dto';
import { UpdateGasolinaDto } from './dto/update-gasolina.dto';

@Injectable()
export class GasolinaService {
  constructor(
    @InjectRepository(Gasolina)
    private readonly gasolinaRepository: Repository<Gasolina>,
  ) {}

  async create(dto: CreateGasolinaDto) {
    const nueva = this.gasolinaRepository.create(dto);
    return await this.gasolinaRepository.save(nueva);
  }

  async findAll() {
    return await this.gasolinaRepository.find({
      relations: ['ventas'],
    });
  }

  async findOne(id: number) {
    const gasolina = await this.gasolinaRepository.findOne({
      where: { id },
      relations: ['ventas'],
    });

    if (!gasolina)
      throw new NotFoundException(`Gasolina con ID ${id} no encontrada`);

    return gasolina;
  }

  async update(id: number, dto: UpdateGasolinaDto) {
    const gasolina = await this.findOne(id);

    const updated = Object.assign(gasolina, dto);
    return await this.gasolinaRepository.save(updated);
  }

  async remove(id: number) {
    const gasolina = await this.findOne(id);
    return await this.gasolinaRepository.remove(gasolina);
  }
}
