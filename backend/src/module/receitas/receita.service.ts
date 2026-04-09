import { Injectable, NotFoundException } from '@nestjs/common';

export interface Receita {
  id: number;
  nome: string;
  tempoPreparo: number;
  custoAproximado: number;
}

@Injectable()
export class ReceitaService {
  private receitas: Receita[] = [];
  private nextId = 1;

  findAll(): Receita[] {
    return this.receitas;
  }

  findOne(id: number): Receita {
    const receita = this.receitas.find((r) => r.id === id);
    if (!receita) throw new NotFoundException(`Receita ${id} não encontrada`);
    return receita;
  }

  create(body: Omit<Receita, 'id'>): Receita {
    const nova: Receita = { id: this.nextId++, ...body };
    this.receitas.push(nova);
    return nova;
  }

  update(id: number, body: Partial<Omit<Receita, 'id'>>): Receita {
    const receita = this.findOne(id);
    Object.assign(receita, body);
    return receita;
  }

  remove(id: number): { message: string } {
    const index = this.receitas.findIndex((r) => r.id === id);
    if (index === -1) throw new NotFoundException(`Receita ${id} não encontrada`);
    this.receitas.splice(index, 1);
    return { message: `Receita ${id} removida` };
  }
}
