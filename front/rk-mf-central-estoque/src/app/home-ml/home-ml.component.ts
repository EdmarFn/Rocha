import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-ml',
  templateUrl: './home-ml.component.html',
  styleUrls: ['./home-ml.component.scss']
})
export class HomeMlComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }

  onClickBotaoAnunciarProduto() {
    this.router.navigate(['/home-ml/anuncio-produto']);
  }


}
