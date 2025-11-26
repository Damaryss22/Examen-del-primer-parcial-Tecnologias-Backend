import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Gasolina } from './entities/gasolina.entity';
import { ClienteModule } from '../cliente/cliente.module';
import { SurtidorModule } from '../surtidor/surtidor.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Gasolina]),
    ClienteModule,
    SurtidorModule,
  ],
  exports: [TypeOrmModule],
})
export class GasolinaModule {}
