import { PartialType } from '@nestjs/mapped-types';
import { CreateSurtidorDto } from './create-surtidor.dto';

export class UpdateSurtidorDto extends PartialType(CreateSurtidorDto) {}