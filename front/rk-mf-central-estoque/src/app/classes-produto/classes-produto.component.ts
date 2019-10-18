import { Metadata } from './../metadata';
import { MetadataClass } from 'src/app/specific-commons/utils/metadata-class';
// import { ObjetoSpringDataRestIdentificavel } from './../../commons/interfaces/utils/ObjetoSpringDataRestIdentificavel';
// import { MetadataClass } from './../specific-commons/utils/metadata-class';
// import { FormularioClassesProdutoComponent } from './formulario-classes-produto/formulario-classes-produto.component';
import { Component, OnInit, Input } from '@angular/core';
// import { ConfiguracaoColuna, ConfiguracaoColunaBuilder } from '@mtec/mtec-simple-table-generic';
// import {ConfirmationService} from 'primeng/api';
// import {DialogService} from 'primeng/api';
// import { BrainService } from '../services-and-entities/brain.service';

@Component({
  selector: 'app-classes-produto',
  templateUrl: './classes-produto.component.html',
  styleUrls: ['./classes-produto.component.scss'],
  // providers: [ConfirmationService, DialogService],
  // entryComponents: [FormularioClassesProdutoComponent],
})
export class ClassesProdutoComponent implements OnInit {

  // public configuracoesColunas: Array<ConfiguracaoColuna> = new Array<ConfiguracaoColuna>();


  // @Input()
  // private metadataClass: MetadataClass;

  constructor(
    // public brainService: BrainService,
    //           private confirmationService: ConfirmationService,
    //           private dialogService: DialogService
              ) { }

  ngOnInit() {
    // this.verificarInputsObrigatorios();
    // this.carregarConfiguracoesColunas(this.getMetadataClass());
  }

//   verificarInputsObrigatorios() {
//     if (!this.metadataClass) {
//       throw new Error('O campo "metadataClass" deve ser informado');
//     }
//   }

//   getMetadataClass() {
//     return this.metadataClass;
//   }


//   carregarConfiguracoesColunas(metadataClass: MetadataClass) {
//     const fieldsClasseProduto = metadataClass.fields;

//     Object.keys(fieldsClasseProduto).forEach((key => {
//       this.configuracoesColunas.push(new ConfiguracaoColuna(fieldsClasseProduto[key].name, fieldsClasseProduto[key].name, true, null));
//     }));
//     this.configuracoesColunas.push(ConfiguracaoColunaBuilder.new().addBotao('fas fa-edit', 'ui-button-info', null, (item: any) => {

//       this.dialogService.open(FormularioClassesProdutoComponent, {
//         data: {metadataClass, objectForm: item},
//         header: 'Formulário Classe Produto',
//         width: '70%'
//       });

//     }, 'teste').addBotao('fas fa-trash', 'ui-button-danger', null, (item: ObjetoSpringDataRestIdentificavel<any>) => {
//       this.excluirItem(item);
//     }, 'teste').build());
//   }

//   excluirItem<T extends ObjetoSpringDataRestIdentificavel<any>>(objeto: T) {
//     this.confirmationService.confirm({
//         message: 'Deseja realmente excluir este item?',
//         accept: () => {
//             this.brainService.obterService(this.getMetadataClass()).excluirLogicamente(objeto.getId());
//         }
//     });
// }

// onObjetoSelecionado(item: ObjetoSpringDataRestIdentificavel<any>) {

// }
getMetadataClass(): MetadataClass {
  return Metadata.Classes.ClasseProduto;
}

}
