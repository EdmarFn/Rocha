import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FabricantesRoutingModule } from './fabricantes-routing.module';
import { FabricantesComponent } from './fabricantes.component';
import { MtecGenericComponentsModule } from '../../mtec-generic-components/mtec-generic-components.module';


@NgModule({
  declarations: [FabricantesComponent],
  imports: [
    CommonModule,
    FabricantesRoutingModule,
    MtecGenericComponentsModule
  ]
})
export class FabricantesModule { }
