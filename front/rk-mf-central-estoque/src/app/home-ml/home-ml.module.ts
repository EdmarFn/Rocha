import { MtecGenericComponentsModule } from './../mtec-generic-components/mtec-generic-components.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeMlRoutingModule } from './home-ml-routing.module';
import { HomeMlComponent } from './home-ml.component';
import {ButtonModule} from 'primeng/button';
import { AnuncioProdutoComponent } from './anuncio-produto/anuncio-produto.component';


@NgModule({
  declarations: [HomeMlComponent, AnuncioProdutoComponent],
  imports: [
    CommonModule,
    ButtonModule,
    HomeMlRoutingModule,
    MtecGenericComponentsModule
  ]
})
export class HomeMlModule { }
