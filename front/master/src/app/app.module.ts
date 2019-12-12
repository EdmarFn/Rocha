import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginModule } from './public/login/login.module';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AddAuthorizationInHeaderInteceptor } from './core/interceptors/AddAuthorizationInHeaderInteceptor';
import { environment } from 'src/environments/environment';
import { UtilsPipeModule } from './pipes/utils-pipe.module';
import { getCoordinator } from './core/mfIntegration/get-coordinator';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
const mfUrlCentralEstoque = environment.microfronts.prefixoUrl + environment.microfronts.centralEstoque.url + '/';
const urlsMicroFronts = [mfUrlCentralEstoque];
@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    LoginModule,
    HttpClientModule,
    UtilsPipeModule
  ],
  providers: [
    { provide: 'urlCentralUsuarios',
    useValue: environment.microservices.prefixoUrl + '/' + environment.microservices.centralUsuarios.url + '/'},
    { provide: 'mfUrlCentralEstoque', useValue: mfUrlCentralEstoque},
    { provide: 'urlsMicroFronts', useValue: urlsMicroFronts},
    { provide: 'urlMfIntegracaoCoordinator', useValue: location.origin + environment.mfIntegration.coordinator.url},
    { provide: 'urlMfIntegracaoDns', useValue: location.origin + environment.mfIntegration.dns.url},
    { provide: 'window', useValue: window },
    { provide: 'getCoordinator', useValue: getCoordinator },
    {
    provide: HTTP_INTERCEPTORS,
    useClass: AddAuthorizationInHeaderInteceptor,
    multi: true,
  }],
  bootstrap: [AppComponent],
})
export class AppModule { }



