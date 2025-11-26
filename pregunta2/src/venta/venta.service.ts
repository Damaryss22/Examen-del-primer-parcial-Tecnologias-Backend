import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Venta } from './entities/venta.entity';
import { CreateVentaDto } from './dto/create-venta.dto';
import { UpdateVentaDto } from './dto/update-venta.dto';

@Injectable()
export class VentaService {
  constructor(
    @InjectRepository(Venta)
    private readonly ventaRepository: Repository<Venta>,
  ) {}

  create(dto: CreateVentaDto) {
    const nueva = this.ventaRepository.create(dto);
    return this.ventaRepository.save(nueva);
  }

  findAll() {
    return this.ventaRepository.find({
      relations: ['surtidor', 'gasolina', 'cliente'],
    });
  }

  findOne(id: number) {
    return this.ventaRepository.findOne({
      where: { id },
      relations: ['surtidor', 'gasolina', 'cliente'],
    });
  }

  update(id: number, dto: UpdateVentaDto) {
    return this.ventaRepository.update(id, dto);
  }

  remove(id: number) {
    return this.ventaRepository.delete(id);
  }
}
