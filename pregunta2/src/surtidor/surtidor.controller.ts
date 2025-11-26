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
import { SurtidorService } from './surtidor.service';
import { CreateSurtidorDto } from './dto/create-surtidor.dto';
import { UpdateSurtidorDto } from './dto/update-surtidor.dto';

@Controller('surtidores')
export class SurtidorController {
  constructor(private readonly surtidorService: SurtidorService) {}

  @Post()
  create(@Body() dto: CreateSurtidorDto) {
    return this.surtidorService.create(dto);
  }

  @Get()
  findAll() {
    return this.surtidorService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.surtidorService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSurtidorDto,
  ) {
    return this.surtidorService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.surtidorService.remove(id);
  }
}
