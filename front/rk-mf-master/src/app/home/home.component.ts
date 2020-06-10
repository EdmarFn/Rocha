import { Component, OnInit, Inject } from '@angular/core';
import { MenuItem } from 'primeng/components/common/menuitem';
import { Dns } from 'src/commons/commons-rocha/mfIntegration/types/dns';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.sass']
})
export class HomeComponent implements OnInit {
  items3: MenuItem[];
  public flagMenuHorizontalAberto = false;
  public urlIframePrincipal: string;

  constructor(@Inject('getDnsWhenLoaded') private getDnsWhenLoaded: (() => Promise<Dns>)) { }

  ngOnInit() {
this.getDnsWhenLoaded().then((dns: Dns) => {

  this.items3 = [{
    label: 'Estoque',
    items: [
        {
          label: 'Parametrização',
          icon: 'fas fa-boxes',
          command: (event: Event) => {
            this.urlIframePrincipal = dns.rkMfCentralEstoque + '/parametrizacao';
          }},
          {
            label: 'Entrada',
            icon: 'fas fa-boxes',
            command: (event: Event) => {
              this.urlIframePrincipal = dns.rkMfCentralEstoque + '/entrada';
            }},
      {
      label: 'Estoque',
      icon: 'fas fa-boxes',
      command: (event: Event) => {
        this.urlIframePrincipal = dns.rkMfCentralEstoque;
      }},
      {
        label: 'Vendas',
        icon: 'fas fa-boxes',
        command: (event: Event) => {
          this.urlIframePrincipal = dns.rkMfCentralVendas;
        }}
    //     {label: 'Download', icon: 'pi pi-fw pi-download'}
    ]
  },
  {
    label: 'Vendas',
    items: [{
      label: 'Pesquisa Valor Mercado',
      icon: 'fas fa-boxes',
      command: (event: Event) => {
        this.urlIframePrincipal = dns.rkMfCentralEstoque + '/parametros/pesquisa-preco-mercado/palavras-chave';
      }},
      {
        label: 'Parâmetros',
        icon: 'fas fa-boxes',
        command: (event: Event) => {
          this.urlIframePrincipal = dns.rkMfCentralEstoque + '/parametros/calculos';
        }}]
  },
  {
    label: 'Mercado Livre',
    items: [{
      label: 'Anunciar ML',
      icon: 'fas fa-boxes',
      command: (event: Event) => {
        this.urlIframePrincipal = dns.rkMfCentralEstoque + '/home-ml/anuncio-produto';
      }},
      {
      label: 'Configurações',
      icon: 'fas fa-boxes',
      command: (event: Event) => {
        this.urlIframePrincipal = dns.rkMfCentralEstoque + '/configuracoes';
      }}
      ]
  }];
});
}


}
