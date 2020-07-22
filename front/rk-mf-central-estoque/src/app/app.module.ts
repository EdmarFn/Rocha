import { CustomHttpInterceptor } from '../commons/commons-rocha/interceptor/custom-http-inteceptor';
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { environment } from '../environments/environment';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { getDnsWhenLoaded } from 'src/commons/commons-rocha/mfIntegration/getDns';
import { getUrlRkMsCentralEstoqueWhenLoaded } from 'src/commons/commons-rocha/functions/getUrlRkMsCentralEstoque';
import { getUrlRkMsCentralMercadoLivreWhenLoaded } from 'src/commons/commons-rocha/functions/getUrlRkMsCentraMercadoLivre';
import { getUrlRkMsCentralVendasWhenLoaded } from '../commons/commons-rocha/functions/getUrlRkMsCentraVendas';
import { getUrlRkMsCentralB2WWhenLoaded } from '../commons/commons-rocha/functions/getUrlRkMsCentralB2W';


@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [

    { provide: 'promiseUrlCentralEstoque',
    useValue: getUrlRkMsCentralEstoqueWhenLoaded()},
    // vendas inicio
    { provide: 'promiseUrlCentralVendas',
    useValue: getUrlRkMsCentralVendasWhenLoaded()},
    { provide: 'getUrlRkMsCentralB2WWhenLoaded',
    useValue: getUrlRkMsCentralB2WWhenLoaded()},
    // vendas fim
    { provide: 'localStorage', useFactory: getLocalStorage },
    { provide: 'getDnsWhenLoaded', useValue: getDnsWhenLoaded},
    { provide: 'getUrlRkMsCentralMercadoLivreWhenLoaded', useValue: getUrlRkMsCentralMercadoLivreWhenLoaded},
    { provide: 'window', useValue: window },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: CustomHttpInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

export function getLocalStorage() {
  return (typeof window !== 'undefined') ? window.localStorage : null;
}
