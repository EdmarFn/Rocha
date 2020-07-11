import { MtecGenericComponentsModule } from './../../mtec-generic-components/mtec-generic-components.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RelacaoCategoriaProdutoCategoriaMlRoutingModule } from './relacao-categoria-produto-categoria-ml-routing.module';
import { RelacaoCategoriaProdutoCategoriaMlComponent } from './relacao-categoria-produto-categoria-ml.component';


@NgModule({
  declarations: [RelacaoCategoriaProdutoCategoriaMlComponent],
  imports: [
    CommonModule,
    RelacaoCategoriaProdutoCategoriaMlRoutingModule,
    MtecGenericComponentsModule,
  ]
})
export class RelacaoCategoriaProdutoCategoriaMlModule { }
