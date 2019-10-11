import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SelecaoCentralComponent } from './selecao-central/selecao-central.component';


const routes: Routes = [
  {path: '**',
  component: SelecaoCentralComponent
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CentraisRoutingModule { }
