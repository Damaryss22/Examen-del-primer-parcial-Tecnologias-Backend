import { Injectable, NotFoundException } from '@nestjs/common';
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

  async create(dto: CreateSurtidorDto) {
    // number → boolean
    const activoBoolean = dto.activo === 1;

    const nuevo = this.surtidorRepository.create({
      ...dto,
      activo: activoBoolean,
    });

    return await this.surtidorRepository.save(nuevo);
  }

  async findAll() {
    return await this.surtidorRepository.find({
      relations: ['ventas'],
    });
  }

  async findOne(id: number) {
    const surtidor = await this.surtidorRepository.findOne({
      where: { id },
      relations: ['ventas'],
    });

    if (!surtidor) throw new NotFoundException(`Surtidor ${id} no encontrado`);
    return surtidor;
  }

  async update(id: number, dto: UpdateSurtidorDto) {
    const surtidor = await this.findOne(id);

    // Si llega dto.activo (number), convertirlo a boolean
    let activoBoolean: boolean | undefined = undefined;
    if (dto.activo !== undefined) {
      activoBoolean = dto.activo === 1;
    }

    const actualizado = Object.assign(surtidor, {
      ...dto,
      activo: activoBoolean ?? surtidor.activo,
    });

    return await this.surtidorRepository.save(actualizado);
  }

  async remove(id: number) {
    const surtidor = await this.findOne(id);
    return await this.surtidorRepository.remove(surtidor);
  }
}
