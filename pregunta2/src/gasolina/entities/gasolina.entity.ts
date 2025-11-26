import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Venta } from '../../venta/entities/venta.entity';

@Entity('gasolinas')
export class Gasolina {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50 })
  nombre: string; // Extra, Súper, Diesel

  @Column({ type: 'decimal', precision: 6, scale: 2 })
  precio: number; // precio por galón

  @OneToMany(() => Venta, (venta) => venta.gasolina)
  ventas: Venta[];
}
