import { MtecGenericComponentsModule } from './../mtec-generic-components/mtec-generic-components.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EntradaRoutingModule } from './entrada-routing.module';
import { EntradaComponent } from './entrada.component';


@NgModule({
  declarations: [EntradaComponent],
  imports: [
    CommonModule,
    EntradaRoutingModule,
    MtecGenericComponentsModule
  ]
})
export class EntradaModule { }
