import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClassesProdutoRoutingModule } from './classes-produto-routing.module';
import { ClassesProdutoComponent } from './classes-produto.component';


@NgModule({
  declarations: [ClassesProdutoComponent],
  imports: [
    CommonModule,
    ClassesProdutoRoutingModule
  ]
})
export class ClassesProdutoModule { }
