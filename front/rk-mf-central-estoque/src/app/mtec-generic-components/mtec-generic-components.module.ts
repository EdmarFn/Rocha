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
import { DropdownModule, CheckboxModule } from 'primeng/primeng';
import {InputTextareaModule} from 'primeng/inputtextarea';
import { MagicCrudPrimitiveTypeComponent } from './magic-crud-primitive-type/magic-crud-primitive-type.component';
import { MagicFormPrimitiveTypeComponent } from './magic-form-primitive-type/magic-form-primitive-type.component';
import { CurrencyMaskModule } from 'ng2-currency-mask';
import {KeyFilterModule} from 'primeng/keyfilter';
import { DisableControlDirective } from './directives/disable-control.directive';
import {AccordionModule} from 'primeng/accordion';
import {ScrollPanelModule} from 'primeng/scrollpanel';
@NgModule({
  declarations: [
    MagicCrudComponent,
    MagicFormComponent,
    MagicCrudPrimitiveTypeComponent,
    MagicFormPrimitiveTypeComponent,
    DisableControlDirective],
  imports: [
    CommonModule,
    SimpleTableGenericModule,
    ScrollPanelModule,
    AutoMessageGenericModule,
    ConfirmDialogModule,
    DynamicDialogModule,
    CheckboxModule,
    ButtonModule,
    AccordionModule,
    // GenericMessageLoadingModule,
    ReactiveFormsModule,
    InputTextModule,
    DropdownModule,
    InputTextareaModule,
    KeyFilterModule,
    CurrencyMaskModule
  ],
  exports: [MagicCrudComponent, MagicFormComponent]
})
export class MtecGenericComponentsModule { }
