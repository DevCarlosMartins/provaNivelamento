import { ApiProperty } from '@nestjs/swagger';

export class ReceitaResponseDto {
  @ApiProperty({ description: 'ID único da receita', example: 1 })
  id: number;

  @ApiProperty({ description: 'Nome da receita', example: 'Bolo de Cenoura' })
  nome: string;

  @ApiProperty({ description: 'Tempo de preparo em minutos', example: 45 })
  tempoPreparo: number;

  @ApiProperty({ description: 'Custo aproximado em reais', example: 25.5 })
  custoAproximado: number;
}
