import { IsString, IsNumber } from 'class-validator';

export class CreateSurtidorDto {
  @IsString()
  nombre: string;

  @IsString()
  codigo?: string;

  @IsString()
  ubicacion?: string;

  @IsNumber()
  activo: number; // 1 = activo, 0 = inactivo
}
