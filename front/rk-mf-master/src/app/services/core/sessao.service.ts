
import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CanActivate, CanActivateChild, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Coordinator } from 'src/app/core/mfIntegration/get-coordinator';
import { Dns } from 'src/commons/commons-rocha/interceptor/mfIntegration/types/dns';



@Injectable({
  providedIn: 'root'
})
export class SessaoService implements CanActivate, CanActivateChild {

  public iframesAux: HTMLElement[] = new Array<HTMLElement>();

  constructor(private httpClient: HttpClient, private router: Router,
              @Inject('getDns') private getDns: (() => Dns),
              @Inject('getDnsWhenLoaded') private getDnsWhenLoaded: (() => Promise<Dns>),
              // @Inject('urlCentralUsuarios') private urlCentralUsuarios: string | (() => string),
              // @Inject('urlsMicroFronts') private urlsMicroFronts: string[],
              @Inject('getCoordinator') private getCoordinator: () => Promise<Coordinator>) {


  }
  seUsuarioEstaLogado(): Promise<boolean> {
    interface BodyWithEmail {email: string; }
    return this.getDnsWhenLoaded().then((dns: Dns) => {
      return this.httpClient.get(dns.rkMsCentralUsuarios + 'user/logged/email').toPromise().then((body: BodyWithEmail) => {
        if (body.email) {
          return true;
        }
        return false;
      }, err => {
        return false;
      });
    });

  }

  getUrlsOfMicroFronts(): string[] {
    return [this.getDns().rkMfCentralVendas, this.getDns().rkMfCentralEstoque];
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const token = route.queryParamMap.get('token');
    if (token) {
      const authorizationData = { token };
      localStorage.setItem('authorizationData', JSON.stringify(authorizationData));
      this.getCoordinator().then(coordinator => {
        coordinator.salvarNoStorageDosMicrofronts('authorizationData', authorizationData)
      });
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
