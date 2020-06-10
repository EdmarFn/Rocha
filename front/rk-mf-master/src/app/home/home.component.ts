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
  items: MenuItem[];
  public flagMenuHorizontalAberto = false;
  public urlIframePrincipal: string;

  constructor(@Inject('getDnsWhenLoaded') private getDnsWhenLoaded: (() => Promise<Dns>)) { }

  ngOnInit() {

    this.items = [
      {
          label: 'Rock',
          icon: 'pi pi-bars',
          command: (event: Event) => {
            this.flagMenuHorizontalAberto = !this.flagMenuHorizontalAberto;
          }

          // items: [{
          //         label: 'New',
          //         icon: 'pi pi-fw pi-plus',
          //         items: [
          //             {label: 'Project'},
          //             {label: 'Other'},
          //         ]
          //     },
          //     {label: 'Open'},
          //     {separator:true},
          //     {label: 'Quit'}
          // ]
      },
      {
          label: 'Edit',
          icon: 'pi pi-fw pi-pencil',
          items: [
              {label: 'Delete', icon: 'pi pi-fw pi-trash'},
              {label: 'Refresh', icon: 'pi pi-fw pi-refresh'}
          ]
      },
      {
          label: 'Help',
          icon: 'pi pi-fw pi-question',
          items: [
              {
                  label: 'Contents'
              },
              {
                  label: 'Search',
                  icon: 'pi pi-fw pi-search',
                  items: [
                      {
                          label: 'Text',
                          items: [
                              {
                                  label: 'Workspace'
                              }
                          ]
                      },
                      {
                          label: 'File'
                      }
              ]}
          ]
      },
      {
          label: 'Actions',
          icon: 'pi pi-fw pi-cog',
          items: [
              {
                  label: 'Edit',
                  icon: 'pi pi-fw pi-pencil',
                  items: [
                      {label: 'Save', icon: 'pi pi-fw pi-save'},
                      {label: 'Update', icon: 'pi pi-fw pi-save'},
                  ]
              },
              {
                  label: 'Other',
                  icon: 'pi pi-fw pi-tags',
                  items: [
                      {label: 'Delete', icon: 'pi pi-fw pi-minus'}
                  ]
              }
          ]
      },
      {separator:true},
      {
          label: 'Quit', icon: 'pi pi-fw pi-times'
      }
  ];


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
