import { ApiProperty } from '@nestjs/swagger';

export class CreateReceitaDto {
  @ApiProperty({
    description: 'Nome da receita',
    example: 'Bolo de Cenoura',
  })
  nome: string;

  @ApiProperty({
    description: 'Tempo de preparo em minutos',
    example: 45,
  })
  tempoPreparo: number;

  @ApiProperty({
    description: 'Custo aproximado em reais',
    example: 25.5,
  })
  custoAproximado: number;
}
