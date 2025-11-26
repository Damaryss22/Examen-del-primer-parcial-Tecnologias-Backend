import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GasolinaService } from './gasolina.service';
import { GasolinaController } from './gasolina.controller';
import { Gasolina } from './entities/gasolina.entity'; // Importa tu entidad
import { ClienteModule } from '../cliente/cliente.module';
import { SurtidorModule } from '../surtidor/surtidor.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Gasolina]), // Agrega esto
    ClienteModule,
    SurtidorModule,
  ],
  controllers: [GasolinaController],
  providers: [GasolinaService],
  exports: [GasolinaService],
})
export class GasolinaModule {}