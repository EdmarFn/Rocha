import { Component, OnInit } from '@angular/core';
import { ClassesProdutoService } from './services/classes-produto.service';
import { ConfiguracaoColuna } from '@mtec/mtec-simple-table-generic';

@Component({
  selector: 'app-classes-produto',
  templateUrl: './classes-produto.component.html',
  styleUrls: ['./classes-produto.component.scss']
})
export class ClassesProdutoComponent implements OnInit {

  public configuracoesColunas: Array<ConfiguracaoColuna> = new Array<ConfiguracaoColuna>();

  constructor(public classesProdutoService: ClassesProdutoService) { }

  ngOnInit() {

    this.carregarConfiguracoesColunas();
  }


  carregarConfiguracoesColunas() {
    this.configuracoesColunas.push(new ConfiguracaoColuna(Metadata.Class.ClasseProduto.Fields.id.name, Metadata.Class.ClasseProduto.Fields.id.name, true, 'string'));
    this.configuracoesColunas.push(new ConfiguracaoColuna(Metadata.Class.ClasseProduto.Fields.nome.name, Metadata.Class.ClasseProduto.Fields.nome.name, true, 'string'));
  }



}
