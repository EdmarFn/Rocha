import { MtecGenericComponentsModule } from './../../mtec-generic-components/mtec-generic-components.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CategoriaProdutoRoutingModule } from './categoria-produto-routing.module';
import { CategoriaProdutoComponent } from './categoria-produto.component';


@NgModule({
  declarations: [CategoriaProdutoComponent],
  imports: [
    CommonModule,
    MtecGenericComponentsModule,
    CategoriaProdutoRoutingModule
  ]
})
export class CategoriaProdutoModule { }
