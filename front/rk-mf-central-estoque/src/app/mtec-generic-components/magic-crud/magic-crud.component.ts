import { UtilsArray } from './../../../commons/classes/uteis/UtilsArray';
import { MetadataUtils } from './../../specific-commons/utils/metadata-utils';
import { MagicFormComponent } from './../magic-form/magic-form.component';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { Component, OnInit, Input } from '@angular/core';
import { ConfiguracaoColuna, ConfiguracaoColunaBuilder } from '@mtec/mtec-simple-table-generic';
import { MetadataClass } from 'src/app/specific-commons/utils/metadata-class';
import { BrainService } from 'src/app/services-and-entities/brain.service';
import { ConfirmationService, DialogService } from 'primeng/api';
import { ObjetoSpringDataRestIdentificavelENomeavel } from 'src/commons/interfaces/utils/ObjetoSpringDataRestIdentificavel';
import { Field } from 'src/app/specific-commons/utils/field';

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'mtec-magic-crud',
  templateUrl: './magic-crud.component.html',
  styleUrls: ['./magic-crud.component.scss'],
  providers: [ConfirmationService, DialogService],
  entryComponents: [MagicFormComponent],
})
export class MagicCrudComponent implements OnInit {

  public configuracoesColunas: Array<ConfiguracaoColuna> = new Array<ConfiguracaoColuna>();


  @Input()
  private metadataClass: MetadataClass;

  @Input()
  private fieldsToExcludeToShowInList: Field[];

  @Input()
  private fieldsToShowInList: Field[];


  public service: SpringBootService<ObjetoSpringDataRestIdentificavelENomeavel<any>>;

  constructor(public brainService: BrainService,
              private confirmationService: ConfirmationService,
              private dialogService: DialogService) { }

  ngOnInit() {
    this.verificarInputsObrigatorios();
    this.carregarService(this.getMetadataClass());
    const fieldsToShow = this.carregarFieldsToShow(this.getMetadataClass());
    this.carregarConfiguracoesColunas(this.getMetadataClass(), fieldsToShow);
  }

  verificarInputsObrigatorios() {
    if (!this.metadataClass) {
      throw new Error('[ERROR - APP] O campo "metadataClass" deve ser informado');
    }

    if (this.fieldsToShowInList
      && this.fieldsToExcludeToShowInList
      && this.fieldsToExcludeToShowInList.length > 0
      && this.fieldsToShowInList.length > 0) {

       throw new Error('[ERROR - APP] O campo "fieldsToShowInList" e o campo '
       + '"fieldsToExcludeToShowInList" não devem ser informados ao mesmo tempo. Metadataclass: '
       + this.getMetadataClass());
    }
  }

  getMetadataClass() {
    return this.metadataClass;
  }

  carregarService(metadataClass: MetadataClass) {
    this.service = this.brainService.obterService(metadataClass);
  }

  carregarFieldsToShow(metadataClass: MetadataClass): Field[] {
    const fieldsToShow = MetadataUtils.getFieldsAsArray(metadataClass);
    if (this.fieldsToExcludeToShowInList) {
      this.fieldsToExcludeToShowInList.forEach(field => {
        UtilsArray.removerIndiceDeUmArray(fieldsToShow,
          UtilsArray.obterIndiceDoObjetoNaListaPorFuncaoDeComparacao(fieldsToShow, (fieldFn: Field) => fieldFn.name === field.name));
      });
    } else if (this.fieldsToShowInList) {
      const fieldsToShowClone = UtilsArray.clone(fieldsToShow);
      fieldsToShowClone.forEach(field => {
          if (UtilsArray.obterIndiceDoObjetoNaListaPorFuncaoDeComparacao(
            this.fieldsToShowInList, (fieldFn: Field) => fieldFn.name === field.name) === -1) {
            UtilsArray.removerObjetoDoArray(fieldsToShow, field);
          }
      });

    }

    return fieldsToShow;
  }


  carregarConfiguracoesColunas(metadataClass: MetadataClass, fieldsToShow: Field[]) {

    fieldsToShow.forEach((field => {
      this.configuracoesColunas.push(new ConfiguracaoColuna(field.name, field.name, true, null));
    }));
    this.configuracoesColunas.push(ConfiguracaoColunaBuilder.new().addBotao('fas fa-edit', 'ui-button-info', null, (item: any) => {

      this.dialogService.open(MagicFormComponent, {
        data: {metadataClass, objectForm: item},
        header: 'Formulário Classe Produto',
        width: '70%'
      });

    }, 'teste').addBotao('fas fa-trash', 'ui-button-danger', null, (item: ObjetoSpringDataRestIdentificavelENomeavel<any>) => {
      this.excluirItem(item);
    }, 'teste').build());
  }

  excluirItem<T extends ObjetoSpringDataRestIdentificavelENomeavel<any>>(objeto: T) {
    this.confirmationService.confirm({
        message: 'Deseja realmente excluir este item?',
        accept: () => {
            this.service.excluirLogicamente(objeto.getId());
        }
    });
}

onObjetoSelecionado(item: ObjetoSpringDataRestIdentificavelENomeavel<any>) {

}

}
