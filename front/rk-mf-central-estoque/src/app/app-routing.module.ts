import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [{ path: '', loadChildren: () => import('./classes-produto/classes-produto.module').then(m => m.ClassesProdutoModule) }, { path: 'entrada', loadChildren: () => import('./entrada/entrada.module').then(m => m.EntradaModule) }, { path: 'configuracoes', loadChildren: () => import('./configuracoes/configuracoes.module').then(m => m.ConfiguracoesModule) }];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
