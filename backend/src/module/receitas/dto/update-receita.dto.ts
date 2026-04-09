import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateReceitaDto {
  @ApiPropertyOptional({
    description: 'Nome da receita',
    example: 'Bolo de Cenoura Atualizado',
  })
  nome?: string;

  @ApiPropertyOptional({
    description: 'Tempo de preparo em minutos',
    example: 60,
  })
  tempoPreparo?: number;

  @ApiPropertyOptional({
    description: 'Custo aproximado em reais',
    example: 30.0,
  })
  custoAproximado?: number;
}
