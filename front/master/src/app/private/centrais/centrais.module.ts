import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CentraisRoutingModule } from './centrais-routing.module';
import { SelecaoCentralComponent } from './selecao-central/selecao-central.component';
import { UtilsPipeModule } from 'src/app/pipes/utils-pipe.module';


@NgModule({
  declarations: [SelecaoCentralComponent],
  imports: [
    CommonModule,
    CentraisRoutingModule,
    UtilsPipeModule
  ]
})
export class CentraisModule { }
