import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SurtidorService } from './surtidor.service';
import { SurtidorController } from './surtidor.controller';
import { Surtidor } from './entities/surtidor.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Surtidor]), // Agrega esto
  ],
  controllers: [SurtidorController],
  providers: [SurtidorService],
  exports: [SurtidorService],
})
export class SurtidorModule {}