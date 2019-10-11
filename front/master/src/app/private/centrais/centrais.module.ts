import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CentraisRoutingModule } from './centrais-routing.module';
import { SelecaoCentralComponent } from './selecao-central/selecao-central.component';


@NgModule({
  declarations: [SelecaoCentralComponent],
  imports: [
    CommonModule,
    CentraisRoutingModule
  ]
})
export class CentraisModule { }
