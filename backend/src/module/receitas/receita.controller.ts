import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { ReceitaService } from './receita.service.js';
import { CreateReceitaDto } from './dto/create-receita.dto.js';
import { UpdateReceitaDto } from './dto/update-receita.dto.js';
import { ReceitaResponseDto } from './dto/receita-response.dto.js';

@ApiTags('Receitas')
@Controller('receitas')
export class ReceitaController {
  constructor(private receitaService: ReceitaService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas as receitas' })
  @ApiResponse({
    status: 200,
    description: 'Lista de receitas retornada com sucesso.',
    type: [ReceitaResponseDto],
  })
  findAll() {
    return this.receitaService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar uma receita pelo ID' })
  @ApiParam({ name: 'id', description: 'ID da receita', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Receita encontrada.',
    type: ReceitaResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Receita não encontrada.' })
  findOne(@Param('id') id: string) {
    return this.receitaService.findOne(+id);
  }

  @Post()
  @ApiOperation({ summary: 'Criar uma nova receita' })
  @ApiBody({ type: CreateReceitaDto })
  @ApiResponse({
    status: 201,
    description: 'Receita criada com sucesso.',
    type: ReceitaResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos.' })
  create(@Body() body: CreateReceitaDto) {
    return this.receitaService.create(body);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar uma receita existente' })
  @ApiParam({ name: 'id', description: 'ID da receita', example: 1 })
  @ApiBody({ type: UpdateReceitaDto })
  @ApiResponse({
    status: 200,
    description: 'Receita atualizada com sucesso.',
    type: ReceitaResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Receita não encontrada.' })
  update(@Param('id') id: string, @Body() body: UpdateReceitaDto) {
    return this.receitaService.update(+id, body);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover uma receita' })
  @ApiParam({ name: 'id', description: 'ID da receita', example: 1 })
  @ApiResponse({ status: 200, description: 'Receita removida com sucesso.' })
  @ApiResponse({ status: 404, description: 'Receita não encontrada.' })
  remove(@Param('id') id: string) {
    return this.receitaService.remove(+id);
  }
}
