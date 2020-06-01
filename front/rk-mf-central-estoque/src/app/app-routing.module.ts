import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  { path: 'configuracoes', loadChildren: () => import('./configuracoes/configuracoes.module').then(m => m.ConfiguracoesModule) },
  { path: 'home-ml', loadChildren: () => import('./home-ml/home-ml.module').then(m => m.HomeMlModule) },
  { path: 'parametros', loadChildren: () => import('./parametros/parametros.module').then(m => m.ParametrosModule) }];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
