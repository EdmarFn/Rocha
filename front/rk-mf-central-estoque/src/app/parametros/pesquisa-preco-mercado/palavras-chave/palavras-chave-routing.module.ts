import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PalavrasChaveComponent } from './palavras-chave.component';

const routes: Routes = [{ path: '', component: PalavrasChaveComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PalavrasChaveRoutingModule { }
