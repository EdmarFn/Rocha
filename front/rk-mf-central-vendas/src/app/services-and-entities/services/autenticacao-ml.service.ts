import { environment } from './../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable, Inject } from '@angular/core';

interface UrlAutenticacao { value: string;
}

@Injectable({
  providedIn: 'root'
})
export class AutenticacaoMlService {

  constructor(private httpClient: HttpClient, @Inject('promiseUrlRkMsCentralMercadoLivre') private promiseUrlRkMsCentralMercadoLivre: Promise<string>) { }

  logar() {
    this.promiseUrlRkMsCentralMercadoLivre.then((urlCentralMercadoLivre: string) => {
      this.httpClient.get<UrlAutenticacao>(urlCentralMercadoLivre + 'urlAutenticacao').toPromise().then((resp: UrlAutenticacao) => {
        const parametroNameRedirectUrl = 'redirect_uri=';
        const urlAutenticacaoMl = resp.value;
        window.location.href = urlAutenticacaoMl.substring(0, resp.value.indexOf(parametroNameRedirectUrl) + parametroNameRedirectUrl.length) + environment.urlToRedirectAfterLoginML;
      }, error => {
        console.log(error);
      });
    });
  }

  salvarToken(token: string): Promise<any> {
    if (!token) {
      throw new Error('Token não foi informado');
    }
    return this.promiseUrlRkMsCentralMercadoLivre.then((urlCentralMercadoLivre: string) => {
      return this.httpClient.get<any>(urlCentralMercadoLivre + '/redirectUriML?code=' + token).toPromise();
    });
    // .then((resp) => {

    // });
  }
}
