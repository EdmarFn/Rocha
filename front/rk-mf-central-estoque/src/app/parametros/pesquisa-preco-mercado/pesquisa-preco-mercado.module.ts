import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PesquisaPrecoMercadoRoutingModule } from './pesquisa-preco-mercado-routing.module';
import { PesquisaPrecoMercadoComponent } from './pesquisa-preco-mercado.component';


@NgModule({
  declarations: [PesquisaPrecoMercadoComponent],
  imports: [
    CommonModule,
    PesquisaPrecoMercadoRoutingModule
  ]
})
export class PesquisaPrecoMercadoModule { }
