import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Surtidor } from './entities/surtidor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Surtidor])],
  exports: [TypeOrmModule],
})
export class SurtidorModule {}
