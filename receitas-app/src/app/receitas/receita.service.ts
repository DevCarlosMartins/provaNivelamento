import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Receita, CreateReceitaDto, UpdateReceitaDto } from './receitas.model';

@Injectable({ providedIn: 'root' })
export class ReceitaService { 

    private readonly API = 'http://localhost:3000/api/receitas';

    constructor(private http: HttpClient) {}

    listar(): Observable<Receita[]> {
        return this.http.get<Receita[]>(this.API);
    }

    buscar(id: number): Observable<Receita> {
    return this.http.get<Receita>(`${this.API}/${id}`);
    }

    criar(dto: CreateReceitaDto): Observable<Receita> {
        return this.http.post<Receita>(this.API, dto);
    }

    atualizar(id: number, dto: UpdateReceitaDto): Observable<Receita> {
        return this.http.put<Receita>(`${this.API}/${id}`, dto);
    }

    remover(id: number): Observable<{ message: string }> {
        return this.http.delete<{ message: string }>(`${this.API}/${id}`);
    }
}
