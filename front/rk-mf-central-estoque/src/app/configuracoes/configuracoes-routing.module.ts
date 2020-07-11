import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ConfiguracoesComponent } from './configuracoes.component';

const routes: Routes = [{ path: '', component: ConfiguracoesComponent }, { path: 'ml', component: ConfiguracoesComponent }, { path: 'relacao-categoria-produto-categoria-ml', loadChildren: () => import('./relacao-categoria-produto-categoria-ml/relacao-categoria-produto-categoria-ml.module').then(m => m.RelacaoCategoriaProdutoCategoriaMlModule) }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConfiguracoesRoutingModule { }
