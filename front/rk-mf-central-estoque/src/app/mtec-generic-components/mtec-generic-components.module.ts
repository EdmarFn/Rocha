import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MagicCrudComponent } from './magic-crud/magic-crud.component';
import { MagicFormComponent } from './magic-form/magic-form.component';
import {SimpleTableGenericModule} from '@magmatec/mtec-simple-table-generic';
import {AutoMessageGenericModule} from 'mtec-auto-message-generic';
import {ConfirmDialogModule} from 'primeng/confirmdialog';
import {DynamicDialogModule} from 'primeng/dynamicdialog';
import { ReactiveFormsModule } from '@angular/forms';
import {InputTextModule} from 'primeng/inputtext';
import {ButtonModule} from 'primeng/button';
import { DropdownModule } from 'primeng/primeng';
import {InputTextareaModule} from 'primeng/inputtextarea';
import { MagicCrudPrimitiveTypeComponent } from './magic-crud-primitive-type/magic-crud-primitive-type.component';
import { MagicFormPrimitiveTypeComponent } from './magic-form-primitive-type/magic-form-primitive-type.component';

@NgModule({
  declarations: [MagicCrudComponent, MagicFormComponent, MagicCrudPrimitiveTypeComponent, MagicFormPrimitiveTypeComponent],
  imports: [
    CommonModule,
    SimpleTableGenericModule,
    AutoMessageGenericModule,
    ConfirmDialogModule,
    DynamicDialogModule,
    ButtonModule,
    // GenericMessageLoadingModule,
    ReactiveFormsModule,
    InputTextModule,
    DropdownModule,
    InputTextareaModule,
  ],
  exports: [MagicCrudComponent, MagicFormComponent]
})
export class MtecGenericComponentsModule { }
