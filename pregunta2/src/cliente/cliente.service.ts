import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './entities/cliente.entity';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  async create(dto: CreateClienteDto) {
    const nuevo = this.clienteRepository.create(dto);
    return await this.clienteRepository.save(nuevo);
  }

  async findAll() {
    return await this.clienteRepository.find({
      relations: ['ventas'],
    });
  }

  async findOne(id: number) {
    const cliente = await this.clienteRepository.findOne({
      where: { id },
      relations: ['ventas'],
    });

    if (!cliente)
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);

    return cliente;
  }

  async update(id: number, dto: UpdateClienteDto) {
    const cliente = await this.findOne(id);

    const updated = Object.assign(cliente, dto);
    return await this.clienteRepository.save(updated);
  }

  async remove(id: number) {
    const cliente = await this.findOne(id);
    return await this.clienteRepository.remove(cliente);
  }
}
