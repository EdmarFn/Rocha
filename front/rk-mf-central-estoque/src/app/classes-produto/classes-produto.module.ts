import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClassesProdutoRoutingModule } from './classes-produto-routing.module';
import { ClassesProdutoComponent } from './classes-produto.component';
import {SimpleTableGenericModule} from '@mtec/mtec-simple-table-generic';

@NgModule({
  declarations: [ClassesProdutoComponent],
  imports: [
    CommonModule,
    ClassesProdutoRoutingModule,
    SimpleTableGenericModule
  ]
})
export class ClassesProdutoModule { }
