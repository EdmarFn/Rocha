import { ButtonModule } from 'primeng/button';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ConfiguracoesRoutingModule } from './configuracoes-routing.module';
import { ConfiguracoesComponent } from './configuracoes.component';
import { ConfMlComponent } from './conf-ml/conf-ml.component';


@NgModule({
  declarations: [ConfiguracoesComponent, ConfMlComponent],
  imports: [
    CommonModule,
    ButtonModule,
    ConfiguracoesRoutingModule
  ]
})
export class ConfiguracoesModule { }
