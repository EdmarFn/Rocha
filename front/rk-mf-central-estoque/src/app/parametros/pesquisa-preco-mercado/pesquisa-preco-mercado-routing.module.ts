import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PesquisaPrecoMercadoComponent } from './pesquisa-preco-mercado.component';

const routes: Routes = [{ path: '', component: PesquisaPrecoMercadoComponent }, { path: 'palavras-chave', loadChildren: () => import('./palavras-chave/palavras-chave.module').then(m => m.PalavrasChaveModule) }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PesquisaPrecoMercadoRoutingModule { }
