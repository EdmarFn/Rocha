import { GenericMessageLoadingModule } from 'mtec-generic-message-loading';
import { DialogModule } from 'primeng/dialog';
import { SimpleTableGenericModule } from 'mtec-simple-table-generic';
import { NgModule, } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { PanelBensAlienadosComponent } from './components/panel-bens-alienados/panel-bens-alienados.component';
import {PanelModule} from 'primeng/panel';
import {InputTextModule} from 'primeng/inputtext';
import {DropdownModule} from 'primeng/dropdown';
import { FormsModule } from '@angular/forms';
import { FormularioDadosBensAlinadosComponent } from './components/formulario-dados-bens-alinados/formulario-dados-bens-alinados.component';
import { AutoMessageGenericModule } from 'mtec-auto-message-generic';

const routes: Routes = [
  { path: 'painel', component: PanelBensAlienadosComponent },
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    PanelModule,
    InputTextModule,
    DropdownModule,
    AutoMessageGenericModule,
    SimpleTableGenericModule,
    DialogModule,
    GenericMessageLoadingModule,
    RouterModule.forChild(routes)
  ],
  declarations: [PanelBensAlienadosComponent, FormularioDadosBensAlinadosComponent],
  exports: [RouterModule]
})
export class BensAlienadosModule { }
