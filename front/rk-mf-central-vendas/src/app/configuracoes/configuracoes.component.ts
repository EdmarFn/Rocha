import { DadosAutenticacaoMlService } from './../services-and-entities/services/dados-autenticacao-ml.service';
import { AutenticacaoMlService } from './../services-and-entities/services/autenticacao-ml.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-configuracoes',
  templateUrl: './configuracoes.component.html',
  styleUrls: ['./configuracoes.component.scss']
})
export class ConfiguracoesComponent implements OnInit {

  constructor(private autenticacaoMlService: AutenticacaoMlService, private dadosAutenticacaoMlService: DadosAutenticacaoMlService) { }

  ngOnInit() {
      // this.dadosAutenticacaoMlService.obter()
  }

  logar() {
    this.autenticacaoMlService.logar();
  }

  seJaExisteTokenAtivo() {

  }

}
