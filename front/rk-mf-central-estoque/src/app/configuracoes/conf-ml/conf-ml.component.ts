import { ContainerValue } from './../../../commons/classes/pojos/ContainerValue';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, Inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

interface DadosAutenticacaoML {
  token: string;
}
@Component({
  selector: 'app-conf-ml',
  templateUrl: './conf-ml.component.html',
  styleUrls: ['./conf-ml.component.scss']
})
export class ConfMlComponent implements OnInit {
  public codeMl: string;
  public flagTokenValido = false;
  constructor(@Inject('getUrlRkMsCentralMercadoLivreWhenLoaded') private getUrlRkMsCentralMercadoLivreWhenLoaded: () => Promise<string>,
              private httpClient: HttpClient,
              private route: ActivatedRoute) {
  }

  ngOnInit() {

    this.route.queryParams.subscribe(params => {
      this.tratarTokenNaUrlSeInformado(params);
    });
    this.carregarFlagTokenValido();
  }

  private tratarTokenNaUrlSeInformado(params) {
    if (params.code) {
      this.getUrlRkMsCentralMercadoLivreWhenLoaded().then((enderecoRkMsCentralMercadoLivre: string) => {
        this.httpClient.post(enderecoRkMsCentralMercadoLivre + '/dadosAutenticacao', { token: params.code } as DadosAutenticacaoML)
          .toPromise()
          .then(response => {
            this.carregarFlagTokenValido();
          });
        // tslint:disable-next-line:no-debugger
        debugger;
      });
    }
  }

  carregarFlagTokenValido() {
    this.getUrlRkMsCentralMercadoLivreWhenLoaded().then((enderecoRkMsCentralMercadoLivre: string) => {
      this.httpClient.get(enderecoRkMsCentralMercadoLivre + 'dadosAutenticacao/valido').toPromise().then((response: ContainerValue) => {
        this.flagTokenValido = true;
      }, (error) => {
        this.flagTokenValido = false;
      });
    });
  }

  onClickBotaoAutenticarML() {
    this.getUrlRkMsCentralMercadoLivreWhenLoaded().then((enderecoRkMsCentralMercadoLivre: string) => {
      this.httpClient.get(enderecoRkMsCentralMercadoLivre + 'urlAutenticacao').toPromise().then((response: ContainerValue) => {
        window.location.href = response.value;
      });
    });
  }

}
