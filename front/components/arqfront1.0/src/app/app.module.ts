import { HttpService } from "./commons/services/http.service";
import { Http, XHRBackend, RequestOptions } from "@angular/http";
import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";

import { AppComponent } from "./app.component";
import { AppRoutingModule } from "./app-routing.module";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { HttpModule } from "@angular/http";
import { MenuModule } from "primeng/menu";
import {ButtonModule} from 'primeng/button';
import { LoginSagaModule } from "mtec-login-saga";
import { getFactoryHttpService } from "mtec-generic-message-loading";
@NgModule({
  declarations: [AppComponent],
  imports: [
    HttpModule,
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MenuModule,
    ButtonModule,
    LoginSagaModule
  ],
  providers: [
    { provide: "prefixoEnderecosRest", useValue: "http://10.10.2.8:8080/consorcio/" },
    { provide: "prefixoEnderecoAutenticacao", useValue: "http://10.10.2.8:8080/autenticar/" },
    {
      provide: Http,
      useFactory: getFactoryHttpService,
      deps: [XHRBackend, RequestOptions]
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
