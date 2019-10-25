import { UtilsPipeModule } from './../pipes/utils-pipe.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { MenubarModule, MenuItem, ButtonModule } from 'primeng/primeng';
import {MegaMenuModule} from 'primeng/megamenu';
import {MenuModule} from 'primeng/menu';
@NgModule({
  declarations: [HomeComponent],
  imports: [
    CommonModule,
    HomeRoutingModule,
    MenubarModule,
    MegaMenuModule,
    MenuModule,
    ButtonModule,
    UtilsPipeModule
  ]
})
export class HomeModule { }
