import { MtecGenericComponentsModule } from './../../mtec-generic-components/mtec-generic-components.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OpcoesEnvioAnuncioProdutoMlRoutingModule } from './opcoes-envio-anuncio-produto-ml-routing.module';
import { OpcoesEnvioAnuncioProdutoMlComponent } from './opcoes-envio-anuncio-produto-ml.component';


@NgModule({
  declarations: [OpcoesEnvioAnuncioProdutoMlComponent],
  imports: [
    CommonModule,
    MtecGenericComponentsModule,
    OpcoesEnvioAnuncioProdutoMlRoutingModule
  ]
})
export class OpcoesEnvioAnuncioProdutoMlModule { }
