import { Module } from '@nestjs/common';
import { ReceitaController } from './receita.controller.js';
import { ReceitaService } from './receita.service.js';

@Module({
  controllers: [ReceitaController],
  providers: [ReceitaService],
})
export class ReceitaModule {}
