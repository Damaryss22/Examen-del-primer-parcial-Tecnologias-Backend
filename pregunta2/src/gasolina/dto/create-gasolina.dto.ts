import { IsString, IsNumber } from 'class-validator';

export class CreateGasolinaDto {
  @IsString()
  nombre: string;

  @IsNumber()
  precio: number;
}
