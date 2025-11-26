// Exportar entidades
export { Cliente } from './cliente/entities/cliente.entity';
export { Gasolina } from './gasolina/entities/gasolina.entity';
export { Venta } from './venta/entities/venta.entity';
export { Surtidor } from './surtidor/entities/surtidor.entity';

// Exportar DTOs
export { CreateClienteDto } from './cliente/dto/create-cliente.dto';
export { UpdateClienteDto } from './cliente/dto/update-cliente.dto';

export { CreateGasolinaDto } from './gasolina/dto/create-gasolina.dto';
export { UpdateGasolinaDto } from './gasolina/dto/update-gasolina.dto';

export { CreateVentaDto } from './venta/dto/create-venta.dto';
export { UpdateVentaDto } from './venta/dto/update-venta.dto';

export { CreateSurtidorDto } from './surtidor/dto/create-surtidor.dto';
export { UpdateSurtidorDto } from './surtidor/dto/update-surtidor.dto';

// Exportar servicios
export { ClienteService } from './cliente/cliente.service';
export { GasolinaService } from './gasolina/gasolina.service';
export { VentaService } from './venta/venta.service';
export { SurtidorService } from './surtidor/surtidor.service';

// Exportar módulos
export { ClienteModule } from './cliente/cliente.module';
export { GasolinaModule } from './gasolina/gasolina.module';
export { VentaModule } from './venta/venta.module';
export { SurtidorModule } from './surtidor/surtidor.module';
