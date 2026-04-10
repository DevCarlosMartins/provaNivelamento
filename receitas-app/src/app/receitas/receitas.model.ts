export interface Receita {
    id: number;
    nome: string;
    tempoPreparo: number; 
    custoAproximado: number; 
}

export interface CreateReceitaDto {
    nome: string;
    tempoPreparo: number;
    custoAproximado: number;
}

export type UpdateReceitaDto = Partial<CreateReceitaDto>;
