import { HttpClient } from '@angular/common/http';
import { Component, OnInit, Inject } from '@angular/core';

@Component({
  selector: 'app-conf-ml',
  templateUrl: './conf-ml.component.html',
  styleUrls: ['./conf-ml.component.scss']
})
export class ConfMlComponent implements OnInit {

  constructor(@Inject('getUrlRkMsCentralMercadoLivreWhenLoaded') private getUrlRkMsCentralMercadoLivreWhenLoaded: () => Promise<string>,
              private httpClient: HttpClient) {



  }

  ngOnInit() {
  }

  onClickBotaoAutenticarML() {
    this.getUrlRkMsCentralMercadoLivreWhenLoaded().then((enderecoRkMsCentralMercadoLivre: string) => {
      console.log('enderecoRkMsCentralMercadoLivre:' + enderecoRkMsCentralMercadoLivre);
      // this.httpClient.post(enderecoRkMsCentralMercadoLivre);
    });
  }

}
