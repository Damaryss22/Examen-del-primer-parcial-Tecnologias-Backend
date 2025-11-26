import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Venta } from '../../venta/entities/venta.entity';

@Entity('surtidores')
export class Surtidor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50 })
  nombre: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  codigo?: string;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @Column({ type: 'varchar', length: 100, nullable: true })
  ubicacion?: string;

  @OneToMany(() => Venta, (venta) => venta.surtidor)
  ventas: Venta[];
}
