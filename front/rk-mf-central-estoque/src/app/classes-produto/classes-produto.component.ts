import { ClasseProduto } from 'src/app/services-and-entities/entities/classe-produto';
import { FormularioClassesProdutoComponent } from './formulario-classes-produto/formulario-classes-produto.component';
import { Component, OnInit } from '@angular/core';
import { ClassesProdutoService } from '../services-and-entities/services/classes-produto.service';
import { ConfiguracaoColuna, ConfiguracaoColunaBuilder } from '@mtec/mtec-simple-table-generic';
import { Metadata } from '../metadata';
import {ConfirmationService} from 'primeng/api';
import {DialogService} from 'primeng/api';
import { Formulario } from 'src/commons/classes/core/formulario.component';

@Component({
  selector: 'app-classes-produto',
  templateUrl: './classes-produto.component.html',
  styleUrls: ['./classes-produto.component.scss'],
  providers: [ConfirmationService, DialogService],
  entryComponents: [FormularioClassesProdutoComponent],
})
export class ClassesProdutoComponent implements OnInit {

  public configuracoesColunas: Array<ConfiguracaoColuna> = new Array<ConfiguracaoColuna>();

  constructor(public classesProdutoService: ClassesProdutoService,
              private confirmationService: ConfirmationService,
              private dialogService: DialogService) { }

  ngOnInit() {
    this.carregarConfiguracoesColunas();
  }


  carregarConfiguracoesColunas() {
    const fieldsClasseProduto = Metadata.Classes.ClasseProduto.fields;
    Object.keys(fieldsClasseProduto).forEach((key => {
      this.configuracoesColunas.push(new ConfiguracaoColuna(fieldsClasseProduto[key].name, fieldsClasseProduto[key].name, true, null));
    }));
    this.configuracoesColunas.push(ConfiguracaoColunaBuilder.new().addBotao('fas fa-edit', 'ui-button-info', null, (item: any) => {

      this.dialogService.open(FormularioClassesProdutoComponent, {
        data: {metadataClass: Metadata.Classes.ClasseProduto},
        header: 'Formulário Classe Produto',
        width: '70%'
      });

    }, 'teste').addBotao('fas fa-trash', 'ui-button-danger', null, (item: ClasseProduto) => {
      this.excluirItem(item);
    }, 'teste').build());
  }

  excluirItem(classeProduto: ClasseProduto) {
    this.confirmationService.confirm({
        message: 'Deseja realmente excluir este item?',
        accept: () => {
            this.classesProdutoService.excluirLogicamente(classeProduto.getId());
        }
    });
}

onObjetoSelecionado(item: ClasseProduto) {

}


}
