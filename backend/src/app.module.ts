import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ReceitaModule } from './module/receitas/receita.module.js';

@Module({
  imports: [ReceitaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
