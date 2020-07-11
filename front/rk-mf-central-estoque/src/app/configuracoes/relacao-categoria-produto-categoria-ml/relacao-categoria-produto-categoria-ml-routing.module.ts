import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RelacaoCategoriaProdutoCategoriaMlComponent } from './relacao-categoria-produto-categoria-ml.component';

const routes: Routes = [{ path: '', component: RelacaoCategoriaProdutoCategoriaMlComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RelacaoCategoriaProdutoCategoriaMlRoutingModule { }
