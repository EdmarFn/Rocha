import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProdutosRoutingModule } from './produtos-routing.module';
import { ProdutosComponent } from './produtos.component';
import { MtecGenericComponentsModule } from '../../mtec-generic-components/mtec-generic-components.module';


@NgModule({
  declarations: [ProdutosComponent],
  imports: [
    CommonModule,
    ProdutosRoutingModule,
    MtecGenericComponentsModule
  ]
})
export class ProdutosModule { }
