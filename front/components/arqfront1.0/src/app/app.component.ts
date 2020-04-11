import { Component, OnInit } from '@angular/core';
import { MenuItem } from "primeng/api";
import { Router } from '@angular/router';
import { SecurityService } from 'mtec-login-saga';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  constructor(public router: Router, private securityService: SecurityService) {

  }
  items: MenuItem[] = new Array<MenuItem>();
  ngOnInit() {
    this.items.push({label: 'Exemplo component', icon: 'pi pi-fw pi-plus', routerLink:"/exemplo-component/painel"})
    this.verificarSeUsuarioPodeAcessarPagina();
    // this.items = [
    //     {},
    //     {label: 'Open', icon: 'pi pi-fw pi-download'},
    //     {label: 'Undo', icon: 'pi pi-fw pi-refresh'}
    // ];
}
verificarSeUsuarioPodeAcessarPagina() {
  this.router.events.subscribe((routeData: any) => {
    if (this.seRouteEstaNaFaseNavigationStart(routeData) && routeData.url === '/publico/login') {
      return;
    } else if (this.seRouteEstaNaFaseNavigationStart(routeData)
    && routeData.url.indexOf('/publico') === -1) {
      if(!this.securityService.seUsuarioEstaAutenticado()) {
        this.router.navigate(['/publico/security/login']);
      }
    }
  });
}

seUsuarioEstaAutenticado() {
  return this.securityService.seUsuarioEstaAutenticado();
}

seUsuarioLogado(): Boolean {
  return false;
}

seRouteEstaNaFaseNavigationStart(routeData: any): Boolean {
  return routeData.toString().indexOf('NavigationStart') !== -1
}
}
