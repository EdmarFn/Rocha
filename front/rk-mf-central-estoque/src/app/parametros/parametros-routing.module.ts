import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ParametrosComponent } from './parametros.component';

const routes: Routes = [{ path: '', component: ParametrosComponent }, 
{ path: 'calculos', loadChildren: () => import('./calculos/calculos.module').then(m => m.CalculosModule) }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ParametrosRoutingModule { }
