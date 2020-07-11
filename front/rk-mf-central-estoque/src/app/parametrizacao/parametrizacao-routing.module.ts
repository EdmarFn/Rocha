import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ParametrizacaoComponent } from './parametrizacao.component';

const routes: Routes = [
  { path: '', component: ParametrizacaoComponent },
  { path: 'produtos', loadChildren: () => import('./produtos/produtos.module').then(m => m.ProdutosModule) },
  { path: 'fabricantes', loadChildren: () => import('./fabricantes/fabricantes.module').then(m => m.FabricantesModule) },
  { path: 'categoria-produto', loadChildren: () => import('./categoria-produto/categoria-produto.module').then(m => m.CategoriaProdutoModule) }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ParametrizacaoRoutingModule { }
