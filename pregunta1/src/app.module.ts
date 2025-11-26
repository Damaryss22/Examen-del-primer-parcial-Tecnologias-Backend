import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GasolinaModule } from './gasolina/gasolina.module';
import { SurtidorModule } from './surtidor/surtidor.module';
import { ClienteModule } from './cliente/cliente.module';

@Module({
  imports: [
    GasolinaModule,
    SurtidorModule,
    ClienteModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
