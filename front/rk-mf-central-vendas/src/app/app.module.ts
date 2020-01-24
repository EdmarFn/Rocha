import { environment } from './../environments/environment';
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { CustomHttpInterceptor } from 'src/commons/commons-rocha/interceptor/custom-http-inteceptor';
import { getUrlRkMsCentralMercadoLivreWhenLoaded } from 'src/commons/commons-rocha/functions/getUrlRkMsCentraMercadoLivre';
@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AppRoutingModule,
  ],
  providers: [{provide: 'promiseUrlRkMsCentralMercadoLivre',
  useValue: getUrlRkMsCentralMercadoLivreWhenLoaded()},
  {
    provide: HTTP_INTERCEPTORS,
    useClass: CustomHttpInterceptor,
    multi: true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
