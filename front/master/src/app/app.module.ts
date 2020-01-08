import { getDnsWhenLoaded } from 'src/app/core/mfIntegration/get-dns';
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
import { getDns } from './core/mfIntegration/get-dns';
getCoordinator();

// const mfUrlCentralEstoque = getDns().rkMfCentralEstoque + '/';
// const urlsMicroFronts = [mfUrlCentralEstoque];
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
    { provide: 'getDns', useValue: getDns},
    { provide: 'getDnsWhenLoaded', useValue: getDnsWhenLoaded},
    // { provide: 'mfUrlCentralEstoque', useValue: mfUrlCentralEstoque},
    // { provide: 'urlsMicroFronts', useValue: urlsMicroFronts},
    { provide: 'urlMfIntegracaoCoordinator', useValue: location.origin + environment.mfIntegration.coordinator.url},
    { provide: 'urlMfIntegracaoDns', useValue: location.origin + environment.mfIntegration.dns.url},
    { provide: 'window', useValue: window },
    { provide: 'getCoordinator', useValue: getCoordinator },
    // { provide: 'loadDns', useValue: loadDns },
    {
    provide: HTTP_INTERCEPTORS,
    useClass: AddAuthorizationInHeaderInteceptor,
    multi: true,
  }],
  bootstrap: [AppComponent],
})
export class AppModule { }



