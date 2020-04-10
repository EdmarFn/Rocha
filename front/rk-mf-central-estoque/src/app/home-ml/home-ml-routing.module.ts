import { AnuncioProdutoComponent } from './anuncio-produto/anuncio-produto.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HomeMlComponent } from './home-ml.component';

const routes: Routes = [{ path: '', component: HomeMlComponent },
{ path: 'anuncio-produto', component: AnuncioProdutoComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeMlRoutingModule { }
