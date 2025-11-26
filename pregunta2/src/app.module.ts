import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GasolinaModule } from './gasolina/gasolina.module';
import { SurtidorModule } from './surtidor/surtidor.module';
import { ClienteModule } from './cliente/cliente.module';
import { VentaModule } from './venta/venta.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'estacion.db', 
      autoLoadEntities: true,  
      synchronize: true,      
    }),

    GasolinaModule,
    SurtidorModule,
    ClienteModule,
    VentaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
