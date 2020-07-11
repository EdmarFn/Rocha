import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-parametrizacao',
  templateUrl: './parametrizacao.component.html',
  styleUrls: ['./parametrizacao.component.scss']
})
export class ParametrizacaoComponent implements OnInit {
  constructor(private router: Router) { }

  ngOnInit() {
  }

  onClickBotaoIrParaProdutos() {
    this.router.navigate(['/parametrizacao/produtos']);
  }

  onClickBotaoIrParaFabricantes() {
    this.router.navigate(['/parametrizacao/fabricantes']);
  }

  onClickBotaoIrParaCategoriaProduto() {
    this.router.navigate(['/parametrizacao/categoria-produto']);
  }

}
