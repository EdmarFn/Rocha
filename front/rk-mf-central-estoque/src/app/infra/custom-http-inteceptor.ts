import { AuthorizationData } from './../../commos-rock/utils-types-rock';
import { ConstantesNome } from './../../commos-rock/constantes-nome';
import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';
import {Injectable, Inject} from '@angular/core';
import {Observable} from 'rxjs';

@Injectable()
export class CustomHttpInterceptor implements HttpInterceptor {

  constructor(@Inject(ConstantesNome.Utils.LocalStorage.name) private localStorage: Storage,
              @Inject(ConstantesNome.Utils.Window.name) private window: Window) {
  }



  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const authorizationData: AuthorizationData = JSON.parse(localStorage.getItem(ConstantesNome.Utils.VariavelDadosAutorizacao.name));
    if (!authorizationData) {
      // this.window.parent.postMessage('testeeee', 'http://localhost:4200');
    }
    if (!authorizationData
      // || !authorizationData.expiraEm
      ) {
      // TODO
    // } else if (new Date() > authorizationData.expiraEm) {
      // TODO
    } else {
      request = request.clone({headers: request.headers.set('Authorization', 'Bearer ' + authorizationData.token)});
      request = request.clone({headers: request.headers.set('idEstabelecimentoAtivo', '2')});
    }
    // if (!request.headers.has('Accept')) {
      //   request = request.clone({headers: request.headers.set('Accept', 'application/json')});
      // }

      // request = request.clone({headers: request.headers.set('Accept-Language', 'fr-FR')});
    return next.handle(request);


  }

}
