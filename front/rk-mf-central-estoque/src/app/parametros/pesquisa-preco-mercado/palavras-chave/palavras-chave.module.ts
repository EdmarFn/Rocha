import { MtecGenericComponentsModule } from './../../../mtec-generic-components/mtec-generic-components.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {AccordionModule} from 'primeng/accordion';
import { PalavrasChaveRoutingModule } from './palavras-chave-routing.module';
import { PalavrasChaveComponent } from './palavras-chave.component';


@NgModule({
  declarations: [PalavrasChaveComponent],
  imports: [
    CommonModule,
    MtecGenericComponentsModule,
    PalavrasChaveRoutingModule,
    AccordionModule
  ]
})
export class PalavrasChaveModule { }
