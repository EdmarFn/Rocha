import { UtilsString } from './../../../commons/classes/uteis/UtilsString';
import { Metadata } from 'src/app/metadata';
import { MetadataUtils } from 'src/app/specific-commons/utils/metadata-utils';
import { UtilsArray } from './../../../commons/classes/uteis/UtilsArray';
import { MagicFormComponent } from './../magic-form/magic-form.component';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { Component, OnInit, Input } from '@angular/core';
import { ConfiguracaoColuna, ConfiguracaoColunaBuilder } from '@mtec/mtec-simple-table-generic';
import { MetadataClass } from 'src/app/specific-commons/utils/metadata-class';
import { BrainService } from 'src/app/services-and-entities/brain.service';
import { ConfirmationService, DialogService } from 'primeng/api';
import { ObjetoSpringDataRestIdentificavelENomeavel } from 'src/commons/interfaces/utils/ObjetoSpringDataRestIdentificavel';
import { Field } from 'src/app/specific-commons/utils/field';
import { Cacheador } from 'src/commons/classes/core/cacheador';


interface TypeCache {objeto: ObjetoSpringDataRestIdentificavelENomeavel<any>; promiseGetPropertyViaHateoas: Promise<string>; }
interface ParametroEntradaCacheadorPropertyViaHateoas {
  objeto: ObjetoSpringDataRestIdentificavelENomeavel<any>;
  field: Field;
}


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

  private fieldsToShow: Field[];

  public service: SpringBootService<ObjetoSpringDataRestIdentificavelENomeavel<any>>;

  constructor(public brainService: BrainService,
              private confirmationService: ConfirmationService,
              private dialogService: DialogService) { }

  ngOnInit() {
    this.verificarInputsObrigatorios();
    const service = this.carregarService(this.getMetadataClass());
    this.service = service;
    const fieldsToShow = this.carregarFieldsToShow(this.getMetadataClass());
    this.fieldsToShow = fieldsToShow;
    this.carregarConfiguracoesColunas(this.getMetadataClass(), fieldsToShow, service);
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
    return this.brainService.obterService(metadataClass);
  }


  private criarCacheadorToGetPropertyViaHateoas(service: SpringBootService<ObjetoSpringDataRestIdentificavelENomeavel<any>>): Cacheador<ParametroEntradaCacheadorPropertyViaHateoas, TypeCache> {

    const cacheador =
    new Cacheador<ParametroEntradaCacheadorPropertyViaHateoas,
            TypeCache>((parametrosEntrada: ParametroEntradaCacheadorPropertyViaHateoas) => {

      const promise = service.obterPropriedadeDoObjetoViaHateoas(parametrosEntrada.objeto, parametrosEntrada.field)
          .then((objetoViaHateoas: ObjetoSpringDataRestIdentificavelENomeavel<any>) => {
              parametrosEntrada.objeto[parametrosEntrada.field.name] = objetoViaHateoas;
              return objetoViaHateoas.getNome();
            }, error => {
              if (error.status !== 404) {
                throw error;
              }
              return null;
            });

      return {objeto: parametrosEntrada.objeto, promiseGetPropertyViaHateoas: promise};

    }, (cache: TypeCache, parametrosEntrada: ParametroEntradaCacheadorPropertyViaHateoas) => {
      return cache.objeto.getId() === parametrosEntrada.objeto.getId();
    });

    return cacheador;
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


  carregarConfiguracoesColunas(metadataClass: MetadataClass,
                               fieldsToShow: Field[],
                               service: SpringBootService<ObjetoSpringDataRestIdentificavelENomeavel<any>>) {
    UtilsArray.clear(this.configuracoesColunas);
    fieldsToShow.forEach((field => {
      if (MetadataUtils.seCampoIsDeTipoMapeadoNoMetadata(field)) {
        const cacheador = this.criarCacheadorToGetPropertyViaHateoas(service);

        this.configuracoesColunas.push(new ConfiguracaoColuna(field.name,
          field.name,
          false, null, (objeto: ObjetoSpringDataRestIdentificavelENomeavel<any>) => {
            return service.obterPropriedadeDoObjetoViaHateoas(objeto, field)
          .then((objetoViaHateoas: ObjetoSpringDataRestIdentificavelENomeavel<any>) => {
              objeto[field.name] = objetoViaHateoas;
              return objetoViaHateoas.getNome();
            }, error => {
              if (error.status !== 404) {
                throw error;
              }
              return '';
            });
          }));
      } else {
        this.configuracoesColunas.push(new ConfiguracaoColuna(field.name, field.name, true, null));
      }



    }));
    this.configuracoesColunas.push(ConfiguracaoColunaBuilder.new().addBotao('fas fa-edit', 'ui-button-info', null, (item: any) => {

      this.abrirFormulario(metadataClass, item);

    }, 'teste').addBotao('fas fa-trash', 'ui-button-danger', null, (item: ObjetoSpringDataRestIdentificavelENomeavel<any>) => {
      this.excluirItem(item);
    }, 'teste').build());
  }

  public abrirFormulario(metadataClass: MetadataClass, item: any) {
    this.dialogService.open(MagicFormComponent, {
      data: { metadataClass, objectForm: item, afterSave: (object) => this.afterSave(object) },
      header: 'Formulário ' + UtilsString.toTitleCaseWithSpace(this.metadataClass.name),
      width: '70%'
    });
  }

  refreshTable() {
    this.carregarConfiguracoesColunas(this.getMetadataClass(), this.fieldsToShow, this.service);
  }

  afterSave(objeto: ObjetoSpringDataRestIdentificavelENomeavel<any>) {
    this.refreshTable();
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
