import { MtecGenericComponentsModule } from './../mtec-generic-components/mtec-generic-components.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClassesProdutoRoutingModule } from './classes-produto-routing.module';
import { ClassesProdutoComponent } from './classes-produto.component';
// import {SimpleTableGenericModule} from '@mtec/mtec-simple-table-generic';
// import {AutoMessageGenericModule} from 'mtec-auto-message-generic';
// // import {GenericMessageLoadingModule} from 'mtec-generic-message-loading';
// import {ConfirmDialogModule} from 'primeng/confirmdialog';
// import {ConfirmationService} from 'primeng/api';
// import { FormularioClassesProdutoComponent } from './formulario-classes-produto/formulario-classes-produto.component';
// import {DynamicDialogModule} from 'primeng/dynamicdialog';
// import { ReactiveFormsModule } from '@angular/forms';
// import {InputTextModule} from 'primeng/inputtext';
// import {ButtonModule} from 'primeng/button';
// import { DropdownModule } from 'primeng/primeng';
@NgModule({
  declarations: [ClassesProdutoComponent,
    // FormularioClassesProdutoComponent
  ],
  imports: [
    CommonModule,
    ClassesProdutoRoutingModule,
    MtecGenericComponentsModule
    // SimpleTableGenericModule,
    // AutoMessageGenericModule,
    // ConfirmDialogModule,
    // DynamicDialogModule,
    // ButtonModule,
    // // GenericMessageLoadingModule,
    // ReactiveFormsModule,
    // InputTextModule,
    // DropdownModule

  ], providers: []
})
export class ClassesProdutoModule { }
