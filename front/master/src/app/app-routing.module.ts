import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SessaoService } from './services/core/sessao.service';


const routes: Routes = [

  {
    path: 'centrais',
    loadChildren: './private/centrais/centrais.module#CentraisModule',
    canActivate: [SessaoService],
    canActivateChild: [SessaoService]
  },
  { path: 'home', loadChildren: () => import('./home/home.module').then(m => m.HomeModule),
  canActivate: [SessaoService],
  canActivateChild: [SessaoService]
 },
  {
    path: '**',
    loadChildren: './public/login/login.module#LoginModule',
  },


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
