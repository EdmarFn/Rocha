import { ButtonModule } from 'primeng/button';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ParametrizacaoRoutingModule } from './parametrizacao-routing.module';
import { ParametrizacaoComponent } from './parametrizacao.component';


@NgModule({
  declarations: [ParametrizacaoComponent],
  imports: [
    CommonModule,
    ParametrizacaoRoutingModule,
    ButtonModule
  ]
})
export class ParametrizacaoModule { }
