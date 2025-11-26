import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { GasolinaService } from './gasolina.service';
import { CreateGasolinaDto } from './dto/create-gasolina.dto';
import { UpdateGasolinaDto } from './dto/update-gasolina.dto';

@Controller('gasolinas')
export class GasolinaController {
  constructor(private readonly gasolinaService: GasolinaService) {}

  @Post()
  create(@Body() dto: CreateGasolinaDto) {
    return this.gasolinaService.create(dto);
  }

  @Get()
  findAll() {
    return this.gasolinaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.gasolinaService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateGasolinaDto,
  ) {
    return this.gasolinaService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.gasolinaService.remove(id);
  }
}
