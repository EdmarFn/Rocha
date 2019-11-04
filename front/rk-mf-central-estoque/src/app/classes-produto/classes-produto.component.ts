import { RepositoryMetadata } from './../../commons/metadata-generator/repository-metadata';
import { Metadata } from './../metadata';
import { MetadataClass } from 'src/commons/metadata-generator/metadata-class';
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


getMetadataClass(): MetadataClass {
  return Metadata.Classes.ClasseProduto;
}

getRepositoryMetadata(): RepositoryMetadata {
  return Metadata;
}

}
