import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReceitaList } from './receita-list/receita-list';
import { ReceitaForm } from './receita-form/receita-form';


const routes: Routes = [
    { path: '', component: ReceitaList },
    { path: 'nova', component: ReceitaForm },
    { path: ':id/editar', component: ReceitaForm },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})

export class ReceitasRoutingModule {}