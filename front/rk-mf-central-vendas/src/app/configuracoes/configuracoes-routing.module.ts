import { TokenMlManagerComponent } from './token-ml-manager/token-ml-manager.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ConfiguracoesComponent } from './configuracoes.component';

const routes: Routes = [{ path: '', component: ConfiguracoesComponent },
{ path: 'tokenMl', component: TokenMlManagerComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConfiguracoesRoutingModule { }
