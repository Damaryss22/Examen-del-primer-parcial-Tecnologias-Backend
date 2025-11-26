import { PartialType } from '@nestjs/mapped-types';
import { CreateGasolinaDto } from './create-gasolina.dto';

export class UpdateGasolinaDto extends PartialType(CreateGasolinaDto) {}