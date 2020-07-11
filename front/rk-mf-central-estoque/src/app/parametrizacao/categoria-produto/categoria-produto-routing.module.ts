import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CategoriaProdutoComponent } from './categoria-produto.component';

const routes: Routes = [{ path: '', component: CategoriaProdutoComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CategoriaProdutoRoutingModule { }
