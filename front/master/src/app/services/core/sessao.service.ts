
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { CanActivate, CanActivateChild, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class SessaoService implements CanActivate, CanActivateChild {
  constructor(private httpClient: HttpClient, private router: Router) {
  }
  seUsuarioEstaLogado(): Promise<boolean> {
    type BodyWithEmail = {email: string};
    return this.httpClient.get(environment.prefixUrl + '/user/logged/email').toPromise().then((body: BodyWithEmail) => {
      if (body.email) {
        return true;
      }
      return false;
    }, err => {
      return false;
    });
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const token = route.queryParamMap.get('token');
    if (token) {
      localStorage.setItem('token', token);
    }
    const currentUrl = window.location.origin + state.url;
    return this.seUsuarioEstaLogado().then((flag: boolean) => {
      if (flag) {
        return flag;
      } else {
        const url = 'login?currentUrl=' + currentUrl.replace('?', '%3F');
        const tree: UrlTree = this.router.parseUrl(url);
        return tree;
      }
    });
  }

  canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.canActivate(route, state);
  }
}
