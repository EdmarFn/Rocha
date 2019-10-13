import { Component, OnInit } from '@angular/core';
import { ClassesProdutoService } from './services/classes-produto.service';
import { ConfiguracaoColuna } from '@mtec/mtec-simple-table-generic';
import { Metadata } from '../metadata';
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
    const fieldsClasseProduto = Metadata.Classes.ClasseProduto.Fields;
    this.configuracoesColunas.push(new ConfiguracaoColuna(fieldsClasseProduto.id.name, fieldsClasseProduto.id.name, true, 'string'));
    this.configuracoesColunas.push(new ConfiguracaoColuna(fieldsClasseProduto.nome.name, fieldsClasseProduto.nome.name, true, 'string'));
  }



}
