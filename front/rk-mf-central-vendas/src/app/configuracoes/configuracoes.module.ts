import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ConfiguracoesRoutingModule } from './configuracoes-routing.module';
import { ConfiguracoesComponent } from './configuracoes.component';
import {AccordionModule} from 'primeng/accordion';
import {ButtonModule} from 'primeng/button';
import { TokenMlManagerComponent } from './token-ml-manager/token-ml-manager.component';
@NgModule({
  declarations: [ConfiguracoesComponent, TokenMlManagerComponent],
  imports: [
    CommonModule,
    ConfiguracoesRoutingModule,
    AccordionModule,
    ButtonModule
  ]
})
export class ConfiguracoesModule { }
