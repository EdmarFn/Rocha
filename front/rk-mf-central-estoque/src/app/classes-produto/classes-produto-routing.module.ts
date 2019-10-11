import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ClassesProdutoComponent } from './classes-produto.component';

const routes: Routes = [{ path: '', component: ClassesProdutoComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ClassesProdutoRoutingModule { }
