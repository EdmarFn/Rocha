import { Injectable } from '@angular/core';
import {
  HttpEvent, HttpInterceptor, HttpHandler, HttpRequest
} from '@angular/common/http';

import { Observable } from 'rxjs';

/** Pass untouched request through to the next request handler. */
@Injectable()
export class AddAuthorizationInHeaderInteceptor implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler):
  Observable<HttpEvent<any>> {
    const authorizationData = JSON.parse(localStorage.getItem('authorizationData'));
    const clonedRequest = req.clone({ headers: req.headers.set('Authorization', 'Bearer ' + authorizationData.token)});
    return next.handle(clonedRequest);
  }
}
