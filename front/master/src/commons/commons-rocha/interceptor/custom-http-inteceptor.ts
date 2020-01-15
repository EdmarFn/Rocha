import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';
import {Injectable, Inject} from '@angular/core';
import {Observable} from 'rxjs';
import { AuthorizationData } from './utils-types-rock';

@Injectable()
export class CustomHttpInterceptor implements HttpInterceptor {

  constructor() {
  }



  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const authorizationData: AuthorizationData = JSON.parse(localStorage.getItem('authorizationData'));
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
