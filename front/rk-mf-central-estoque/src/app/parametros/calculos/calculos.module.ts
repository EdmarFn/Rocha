import { ButtonModule } from 'primeng/button';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalculosRoutingModule } from './calculos-routing.module';
import { CalculosComponent } from './calculos.component';
import { VariavelEOperacaoCrudComponent } from './variavel-e-operacao-crud/variavel-e-operacao-crud.component';
import { MtecGenericComponentsModule } from '../../mtec-generic-components/mtec-generic-components.module';


@NgModule({
  declarations: [CalculosComponent, VariavelEOperacaoCrudComponent],
  imports: [
    CommonModule,
    ButtonModule,
    CalculosRoutingModule,
    MtecGenericComponentsModule
  ]
})
export class CalculosModule { }
