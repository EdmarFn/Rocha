import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { OpcoesEnvioAnuncioProdutoMlComponent } from './opcoes-envio-anuncio-produto-ml.component';

const routes: Routes = [{ path: '', component: OpcoesEnvioAnuncioProdutoMlComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OpcoesEnvioAnuncioProdutoMlRoutingModule { }
