import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MagicCrudComponent } from './magic-crud/magic-crud.component';
import { MagicFormComponent } from './magic-form/magic-form.component';
import {SimpleTableGenericModule} from '@mtec/mtec-simple-table-generic';
import {AutoMessageGenericModule} from 'mtec-auto-message-generic';
import {ConfirmDialogModule} from 'primeng/confirmdialog';
import {DynamicDialogModule} from 'primeng/dynamicdialog';
import { ReactiveFormsModule } from '@angular/forms';
import {InputTextModule} from 'primeng/inputtext';
import {ButtonModule} from 'primeng/button';
import { DropdownModule } from 'primeng/primeng';
import {InputTextareaModule} from 'primeng/inputtextarea';

@NgModule({
  declarations: [MagicCrudComponent, MagicFormComponent],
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
