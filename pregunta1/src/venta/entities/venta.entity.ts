import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Surtidor } from '../../surtidor/entities/surtidor.entity';
import { Gasolina } from '../../gasolina/entities/gasolina.entity';
import { Cliente } from '../../cliente/entities/cliente.entity';

@Entity('ventas')
export class Venta {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Surtidor, (surtidor) => surtidor.ventas, { eager: true })
  surtidor: Surtidor;

  @ManyToOne(() => Gasolina, (gasolina) => gasolina.ventas, { eager: true })
  gasolina: Gasolina;

  @ManyToOne(() => Cliente, (cliente) => cliente.ventas, { eager: true })
  cliente: Cliente;

  @Column({ type: 'decimal', precision: 6, scale: 2 })
  cantidadGalones: number;

  @Column({ type: 'decimal', precision: 7, scale: 2 })
  total: number;

  @Column({ type: 'varchar', length: 50 })
  formaPago: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha: Date;
}
