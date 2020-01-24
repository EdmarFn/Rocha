import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProdutosRoutingModule } from './produtos-routing.module';
import { ProdutosComponent } from './produtos.component';
import { SimpleTableGenericModule } from '@mtec/mtec-simple-table-generic';

@NgModule({
  declarations: [ProdutosComponent],
  imports: [
    CommonModule,
    ProdutosRoutingModule,
    SimpleTableGenericModule
  ]
})
export class ProdutosModule { }
