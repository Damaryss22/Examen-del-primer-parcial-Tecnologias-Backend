import { IsString, IsNumber } from 'class-validator';

export class CreateVentaDto {
  @IsNumber()
  surtidorId: number;

  @IsNumber()
  gasolinaId: number;

  @IsNumber()
  clienteId: number;

  @IsNumber()
  cantidadGalones: number;

  @IsNumber()
  total: number;

  @IsString()
  formaPago: string;
}
