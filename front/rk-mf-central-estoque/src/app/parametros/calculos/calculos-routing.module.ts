import { VariavelEOperacaoCrudComponent } from './variavel-e-operacao-crud/variavel-e-operacao-crud.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CalculosComponent } from './calculos.component';

const routes: Routes = [{ path: '', component: CalculosComponent },
                        { path: 'variavel-e-operacao-crud', component: VariavelEOperacaoCrudComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CalculosRoutingModule { }
