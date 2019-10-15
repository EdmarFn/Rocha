import { Component, OnInit } from '@angular/core';
import { ClassesProdutoService } from './services/classes-produto.service';
import { ConfiguracaoColuna, ConfiguracaoColunaBuilder } from '@mtec/mtec-simple-table-generic';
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
    Object.keys(fieldsClasseProduto).forEach((key => {
      this.configuracoesColunas.push(new ConfiguracaoColuna(fieldsClasseProduto[key].name, fieldsClasseProduto[key].name, true, null));
    }));
    this.configuracoesColunas.push(ConfiguracaoColunaBuilder.new().addBotao('teste', 'teste', null, (item: any) => {
      this.classesProdutoService.excluir(item);
    }, 'teste').addBotao('fas fa-link', 'btn', null, (item: any) => {
      this.classesProdutoService.excluir(item);
    }, 'teste').build());
  }



}
