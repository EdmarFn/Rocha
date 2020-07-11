import { UtilsObjeto } from './../../../commons/classes/uteis/UtilsObjeto';
import { ConfigDefaultValue } from './../../../commons/metadata-generator/annotations/default-value';
import { Decorator } from './../../../commons/metadata-generator/decorator';
import { HttpClient } from '@angular/common/http';
import { ConfigDropDown } from './../../../commons/metadata-generator/annotations/dropdown';
import { RepositoryMetadata } from './../../../commons/metadata-generator/repository-metadata';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { UtilsArray } from './../../../commons/classes/uteis/UtilsArray';
import { Component, OnInit, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MetadataClass } from 'src/commons/metadata-generator/metadata-class';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/api';
import { BrainService } from 'src/app/services-and-entities/brain.service';
import { Field } from 'src/commons/metadata-generator/field';
import { MetadataUtils } from 'src/commons/metadata-generator/metadata-utils';
import { forkJoin } from 'rxjs';
import { IdentificavelENomeavel } from 'src/commons/interfaces/utils/IdentificavelENomeavel';
import { UtilsComponentsPrime } from 'src/commons/classes/uteis/UtilsComponentsPrime';
import { Metadata } from 'src/app/metadata';
import { ItemDropDown } from 'src/commons/interfaces/utils/ItemDropDown';
import { UtilsObjeto } from 'src/commons/classes/uteis/UtilsObjeto';

interface RepositorioOpcoes {
  chave: MetadataClass | string;
  itemsDisponiveisEscolha: ItemDropDown[];
}

interface RegistryOfFieldsWithDefaultValue {
  field: Field;
  value: any;
}
// interface RepositorioOpcoesByField {
//   nameField: string;
//   itemsDisponiveisEscolha: ItemDropDown[];
// }

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'mtec-magic-form',
  templateUrl: './magic-form.component.html',
  styleUrls: ['./magic-form.component.scss'],
  providers: [BrainService]
})
export class MagicFormComponent implements OnInit {

  @Input()
  private repositoryMetadata: RepositoryMetadata;

  edicaoForm: FormGroup;
  servicePrincipal: SpringBootService<any>;
  metadataClass: MetadataClass;
  saveFunction: (item: any) => Promise<any>;
  afterSaveFunction: (item: any) => void;
  repositoriosOpcoes: RepositorioOpcoes[] = new Array<RepositorioOpcoes>();
  // repositoriosOpcoesByField: RepositorioOpcoesByField[] = new Array<RepositorioOpcoesByField>();
  private flagRepositoriosJaCarregados = false;
  private promisesThatLoadRepositories: Promise<any>[] = new Array<Promise<any>>();
  private valoresDosCamposComDefaultValue = new Array<RegistryOfFieldsWithDefaultValue>();

  objectForm: any;

  constructor(private formBuilder: FormBuilder,
              public config: DynamicDialogConfig,
              public ref: DynamicDialogRef,
              public brainService: BrainService,
              private httpClient: HttpClient) { }

  ngOnInit() {

    if (this.config.data) {
      this.objectForm = this.config.data.objectForm;
      this.saveFunction = this.config.data.saveFunction;
      this.metadataClass = this.config.data.metadataClass;
      this.repositoryMetadata = this.config.data.repositoryMetadata;
      if (!this.objectForm) {
        this.objectForm = this.metadataClass.newInstance();
      }
      this.afterSaveFunction = this.config.data.afterSave;
    }
    if (!this.repositoryMetadata) {
      throw new Error('O repositoryMetadata deve ser informado.');
    }
    this.servicePrincipal = this.brainService.obterService(this.obterMetadataClass());
    this.edicaoForm = this.construirForm(this.repositoryMetadata, this.obterMetadataClass(), this.objectForm);
    // this.edicaoForm.valueChanges.subscribe(formData => {
    //   console.log(formData);
    // });
  }

  seFieldComDefaultValueJaTeveOValorRecuperado(field: Field) {
    const indiceDoObjeto = UtilsArray.obterIndiceDoObjetoNaListaPorFuncaoDeComparacao(this.valoresDosCamposComDefaultValue,
       ((registro: RegistryOfFieldsWithDefaultValue) => {
      return registro.field.name === field.name;
    }));

    return indiceDoObjeto !== -1;
  }

  atualizarValorDeCampoNoFormulario(field: Field, novoValor: any) {
    const objeto = {};
    const metadataUtils = MetadataUtils.get(this.repositoryMetadata);
    if (field && novoValor && metadataUtils.ifFieldIsArray(field) && this.ifFieldHasArrayWithComplexTypes(field)) {
      this.setNullInIdOfEachItemInArray(field, novoValor as Array<any>);
    }
    objeto[field.name] = novoValor;
    this.edicaoForm.patchValue(objeto);
    // this.edicaoForm.controls[field.name].patchValue(novoValor, {onlySelf: true});
    // this.edicaoForm.controls[field.name].markAsTouched();
  }

  private setNullInIdOfEachItemInArray(field: Field, novoValor: Array<any>) {
    const metadataUtils = MetadataUtils.get(this.repositoryMetadata);
    const genericType = metadataUtils.getGenericTypeOfArrayField(field);
    const metadataClass: MetadataClass = metadataUtils.getMetadataClassWithSameName(genericType);
    const fieldId = metadataUtils.getFieldWithDecorator(metadataClass, this.repositoryMetadata.Decorators.Id);
    novoValor.forEach(nv => nv[fieldId.name] = null);
  }

  definirValorDosCamposComDefaultValue(objetoInForm): Promise<any>[] {
    const promises: Promise<any>[] = [];
    this.getFields().forEach((field: Field) => {
      const flagIfFieldWithDefaultValue = this.ifFieldWithDefaultValue(field);
      const flagIfFieldWithDefaultValueJaTeveOValorRecuperado = this.seFieldComDefaultValueJaTeveOValorRecuperado(field);
      if (flagIfFieldWithDefaultValue && !flagIfFieldWithDefaultValueJaTeveOValorRecuperado) {
        const arrayOfFieldsQueAsAnotacoesDesteDependem = MetadataUtils
          .get(this.repositoryMetadata)
          .getArrayOfFieldsQueAsAnotacoesDesteDependem(field);

        if ((arrayOfFieldsQueAsAnotacoesDesteDependem.length === 0
            || !this.seFieldDependeDeOutroAindaNulo(field))) {
              const declaracaoDecoratorDefaultValue = Metadata.Decorators.DefaultValue;
              const configDefaultValue: ConfigDefaultValue = MetadataUtils.get(this.repositoryMetadata)
              .getArgumentOfAnnotation(field,
                                      declaracaoDecoratorDefaultValue,
                                      declaracaoDecoratorDefaultValue.parameters.config) as ConfigDefaultValue;
              if (!configDefaultValue) {
                throw new Error(`O parâmetro ${declaracaoDecoratorDefaultValue.parameters.config.name}
                                deve ser definido. Field: ${field.name};
                                Annotation: ${declaracaoDecoratorDefaultValue.name};
                                Casse: ${this.metadataClass.name}`);
              }

              const promise = this.brainService
              .interpretarTextoComElExpression(configDefaultValue.uriToGet, objetoInForm).then((uriToGet: string) => {
                return this.httpClient.get(uriToGet).toPromise().then((retorno: Array<any>) => {
                  const novoValor = configDefaultValue.nameOfPropertyValue ? retorno[configDefaultValue.nameOfPropertyValue] : retorno;
                  this.valoresDosCamposComDefaultValue.push({field, value: novoValor});
                  this.atualizarValorDeCampoNoFormulario(field, novoValor);
                  return {field, novoValor};
                }, (error => {
                  console.error(error);
                  return null;
                }));
              });
              promises.push(promise);
        }
      }
    });
    return promises;
  }

  obterMetadataClass(): MetadataClass {
    return this.metadataClass;
  }

  obterRepositoryMetadata(): RepositoryMetadata {
    return this.repositoryMetadata;
  }

  getFields(): Field[] {
    return this.obterFieldsDaMetadataClass(this.repositoryMetadata, this.metadataClass);
  }

  obterFieldsDaMetadataClass(repositoryMetadata: RepositoryMetadata, metadataClass: MetadataClass): Field[] {
    return MetadataUtils.get(repositoryMetadata).getFieldsAsArray(metadataClass);
  }

  onChangePropertyNecessairilyToOther(repositoryMetadata: RepositoryMetadata, metadataClass: MetadataClass, event?: any) {
    const promises = [];
    this.obterFieldsDependentes(repositoryMetadata, metadataClass).forEach((field: Field) => {
      const metadataUtils = MetadataUtils.get(repositoryMetadata);
      if (metadataUtils.ifFieldHasDecorator(field, repositoryMetadata.Decorators.DropDown)) {
        this.adicionarRepositorioByFieldParaSelecao(field);
      }
    });

    const promisesDefinicaoValorCampos = this.definirValorDosCamposComDefaultValue(this.obterObjetoPreenchidoPeloFormulario());
    forkJoin(promisesDefinicaoValorCampos).toPromise().then(response => {
      if (response && response.length && UtilsArray.toArrayWithoutNull(response).length > 0) {
        this.onChangePropertyNecessairilyToOther(repositoryMetadata, metadataClass);
      }
    }, error => {
      // tslint:disable-next-line:no-debugger
      debugger;
      throw error;
    });
  }

  obterFieldsDependentes(repositoryMetadata: RepositoryMetadata, metadataClass: MetadataClass) {
    const allFields = this.obterFieldsDaMetadataClass(repositoryMetadata, metadataClass);
    const retorno = new Array<Field>();
    allFields.forEach((field: Field) => {
      if (MetadataUtils.get(repositoryMetadata).ifFieldTemAnotacaoReferenciandoValorDeOutroField(field)) {
        retorno.push(field);
      }
    });
    return retorno;
  }

  private construirForm(repositoryMetadata: RepositoryMetadata, metadataClass: MetadataClass, objectForm: any): FormGroup {
    const fields: Field[] = this.obterFieldsDaMetadataClass(repositoryMetadata, metadataClass);
    const objetoToParameterGroup = {};
    let textoParametroGroupToEval = '{';
    fields.forEach((field: Field, index) => {
      const metadataUtils = MetadataUtils.get(this.repositoryMetadata);
      if (this.seCampoIsDeTipoMapeadoNoMetadata(field) && !this.ifFieldIsId(field)) {
        this.promisesThatLoadRepositories.push(
          this.adicionarRepositorioDeOpcoesParaSelecao(field,
            metadataUtils.getClassInMetadataThatRepresentsTypeOfField(field)));
      }
      if (this.ifFieldHasAnnotationDropDown(field, this.repositoryMetadata)) {
        this.adicionarRepositorioByFieldParaSelecao(field);
      }

      if (this.ifFieldIsArray(field) && this.ifFieldHasArrayWithComplexTypes(field)) {
        if (!objectForm[field.name]) {
          objectForm[field.name] = new Array<any>();
        } else {
          this.servicePrincipal.obterPropriedadeDoObjetoViaHateoas(objectForm, field).then(resp => {
            const objeto = {};
            objeto[field.name] = resp;
            this.edicaoForm.patchValue(objeto);
            objetoToParameterGroup[field.name] =
            [objectForm ? objectForm[field.name] : '',
             this.ifFieldIsId(field) ? null : this.ifFieldIsArray(field) ? [] : Validators.required];
          });
        }
      }

      let opcoesField = null;
      if (this.ifFieldIsId(field)) {
        opcoesField = null;
      } else if (this.ifFieldIsArray(field) || metadataUtils.ifFieldHasDecorator(field, this.repositoryMetadata.Decorators.NotRequired)) {
        opcoesField = [];
       } else {
         opcoesField = Validators.required;
       }

      objetoToParameterGroup[field.name] =
      [objectForm ? objectForm[field.name] : '',
      opcoesField];
    });

    if (this.promisesThatLoadRepositories.length !== 0) {
      forkJoin(this.promisesThatLoadRepositories).toPromise().then(res => {
        this.flagRepositoriosJaCarregados = true;
      });
    } else {
      this.flagRepositoriosJaCarregados = true;
    }
    textoParametroGroupToEval += '}';

    return this.formBuilder.group(objetoToParameterGroup);
  }

  private ifFieldHasArrayWithComplexTypes(field: Field) {
    const genericType = MetadataUtils.get(this.repositoryMetadata).getGenericTypeOfArrayField(field);
    return genericType !== 'string' && genericType !== 'number';
  }

  adicionarRepositorioByFieldParaSelecao(field: Field): Promise<any> {
    const promises = [];
    const repositorioMetadata = this.repositoryMetadata;

    const arrayOfFieldsQueAsAnotacoesDesteDependem = MetadataUtils
    .get(this.repositoryMetadata)
    .getArrayOfFieldsQueAsAnotacoesDesteDependem(field);

    if (this.ifFieldHasAnnotationDropDown(field, repositorioMetadata)
    && (arrayOfFieldsQueAsAnotacoesDesteDependem.length === 0
      || !this.seFieldDependeDeOutroAindaNulo(field))) {
      const declarationOfDecoratorDropDown = Metadata.Decorators.DropDown;
      const configDropDown: ConfigDropDown = MetadataUtils.get(repositorioMetadata)
      .getArgumentOfAnnotation(field,
                              declarationOfDecoratorDropDown,
                              declarationOfDecoratorDropDown.parameters.config) as ConfigDropDown;
      if (!configDropDown) {
        throw new Error(`O parâmetro ${declarationOfDecoratorDropDown.parameters.config.name}
                        deve ser definido. Field: ${field.name};
                        Annotation: ${declarationOfDecoratorDropDown.name};
                        Casse: ${this.metadataClass.name}`);
      }
      const objetoInForm = this.obterObjetoPreenchidoPeloFormulario();
      return this.brainService
      .interpretarTextoComElExpression(configDropDown.uriToGetList, objetoInForm).then((uriToGetList: string) => {
        return this.httpClient.get(uriToGetList).toPromise().then((listaResponse: Array<any>) => {
          const listaRetorno = configDropDown.propertyOfReturnWithList
          ? UtilsObjeto.obterValorDeUmaPropriedadeNoObjeto(listaResponse, configDropDown.propertyOfReturnWithList)
          : listaResponse;
          const listItemDropDown = UtilsComponentsPrime
          .toListItemDropDown(listaRetorno, (itemLista) => {
            const namePropertyToValue = configDropDown.nameOfPropertyValue;
            if (namePropertyToValue) {
              return itemLista[namePropertyToValue];
            } else {
              return itemLista;
            }
          }, (itemLista) => {
            const namePropertyToLabel = configDropDown.nameOfPropertyLabel;
            if (namePropertyToLabel) {
              return itemLista[namePropertyToLabel];
            } else {
              return itemLista && itemLista.toString ? itemLista.toString() : itemLista;
            }
          });
          this.removerRepositorioParaMesmaChave(field.name);
          this.repositoriosOpcoes.push({chave: field.name, itemsDisponiveisEscolha: listItemDropDown});
          return listaRetorno;
        });
      });
    }
  }

  private adicionarRepositorioDeOpcoesParaSelecao(field: Field, metadataClass: MetadataClass): Promise<any> {
    const metadataUtils = MetadataUtils.get(this.repositoryMetadata);
    const classInMetadataThatRepresentsTypeOfField = metadataUtils.getClassInMetadataThatRepresentsTypeOfField(field);
    if (!classInMetadataThatRepresentsTypeOfField) {
      throw new Error('Não existe uma classe que representa o tipo do campo ' + field.name + ' de tipo ' + field.type);
    }
    const serviceOfTypeField = this.brainService.obterService(classInMetadataThatRepresentsTypeOfField);
    if (!serviceOfTypeField) {
      throw new Error('Não foi possível obter um service correspondente ao tipo do field ' + field.name + ' de tipo ' + field.type);
    }
    return serviceOfTypeField
      .listarTodosAtivos()
      .then((items: Array<IdentificavelENomeavel<any>>) => {
        const listItemDropDown = UtilsComponentsPrime
          .toListItemDropDown(items, (item) => item, (item: IdentificavelENomeavel<any>) => item.getNome());

        this.removerRepositorioParaMesmaChave(metadataClass);
        this.repositoriosOpcoes.push({ chave: metadataClass, itemsDisponiveisEscolha: listItemDropDown });
      });
  }

  private removerRepositorioParaMesmaChave(chave: any) {
    const indiceDeRepositorioIgualNaLista = UtilsArray
      .obterIndiceDoObjetoNaListaPorFuncaoDeComparacao(this.repositoriosOpcoes, (item: RepositorioOpcoes) => {
        return item.chave === chave;
      });
    if (indiceDeRepositorioIgualNaLista !== -1) {
      this.repositoriosOpcoes.splice(indiceDeRepositorioIgualNaLista, 1);
    }
  }

  seCampoIsDeTipoMapeadoNoMetadata(field: Field): boolean {
    return MetadataUtils.get(this.repositoryMetadata).seCampoIsDeTipoMapeadoNoMetadata(field);
  }

  ifFieldIsId(field: Field) {
    return MetadataUtils.get(this.repositoryMetadata).ifFieldHasDecorator(field, Metadata.Decorators.Id)
    || MetadataUtils.get(this.repositoryMetadata).ifFieldHasDecorator(field, Metadata.Decorators.CompositeId);
  }

  ifFieldIsArray(field: Field) {
    return MetadataUtils.get(this.repositoryMetadata).ifFieldIsArray(field);
  }

  ifFieldIsBigText(field: Field): boolean {
    return MetadataUtils.get(this.repositoryMetadata).ifFieldHasDecorator(field, Metadata.Decorators.BigText);
  }

  ifFieldWithDefaultValue(field: Field): boolean {
    return MetadataUtils.get(this.repositoryMetadata).ifFieldHasDecorator(field, Metadata.Decorators.DefaultValue);
  }

  getMetadataClassOfGenericTypeInField(field: Field) {
    const nameType = this.toGenericTypeOfArrayField(field);
    if (!nameType || nameType.length < 1) {
      throw new Error('Houve um erro ao obter o nome do tipo genérico do field informado');
    }
    let metadataClassEncontrada = null;
    UtilsArray.forEachPropertiesOfObject(Metadata.Classes, (metadataClass: MetadataClass) => {
      if (metadataClass.name === nameType) {
        metadataClassEncontrada = metadataClass;
        return;
      }
    });
    if (!metadataClassEncontrada) {
      throw new Error('Não há uma metadataClass para o tipo: '
      + nameType + '. --- '
      + 'Class: ' + this.metadataClass.name + '; '
      + 'Field: ' + field.name + '; '
      + 'Type of Field: ' + field.type + '.');
    }
    return metadataClassEncontrada;
  }

  toGenericTypeOfArrayField(field: Field) {
    return MetadataUtils.get(this.repositoryMetadata).getGenericTypeOfArrayField(field);
  }

  ifGenericTypeOfArrayFieldIsNumberOrString(field: Field) {
    const genericType = MetadataUtils.get(this.repositoryMetadata).getGenericTypeOfArrayField(field);
    return genericType === 'string' || genericType === 'number';
  }

  obterMetadataDoTipoDoCampo(field: Field): MetadataClass {
    return MetadataUtils.get(this.repositoryMetadata).getClassInMetadataThatRepresentsTypeOfField(field);
  }

  obterOpcoesDisponiveisSelecao(chave: MetadataClass | string): Array<ItemDropDown> {
    const repositoriosEncontrados = this.repositoriosOpcoes.filter((repositorio: RepositorioOpcoes) => {
      return repositorio.chave === chave;
    });
    if (!this.flagRepositoriosJaCarregados
    && (repositoriosEncontrados.length === 0
    || repositoriosEncontrados.length > 1)) {
      return [];
    } else if (repositoriosEncontrados.length === 0) {
      return null;
      // throw new Error('Houve falha na busca por um repositório!');
    } else if (repositoriosEncontrados.length > 1) {
      throw new Error('Mais de um repositório foi encontrado na busca por repositórios!');
    }

    return repositoriosEncontrados[0].itemsDisponiveisEscolha;
  }

  // obterOpcoesDisponiveisSelecaoByNameField(nameField: string): Array<ItemDropDown> {
  //   const repositoriosEncontrados = this.repositoriosOpcoes.filter((repositorio: RepositorioOpcoes) => {
  //     return repositorio.chave === nameField;
  //   });
  //   if (!this.flagRepositoriosJaCarregados
  //   && (repositoriosEncontrados.length === 0
  //   || repositoriosEncontrados.length > 1)) {
  //     return [];
  //   } else if (repositoriosEncontrados.length === 0) {
  //     throw new Error('Houve falha na busca por um repositório!');
  //   } else if (repositoriosEncontrados.length > 1) {
  //     throw new Error('Mais de um repositório foi encontrado na busca por repositórios!');
  //   }

  //   return repositoriosEncontrados[0].itemsDisponiveisEscolha;
  // }

  salvar(formGroup: FormGroup) {
    if (this.objectForm) {
      UtilsObjeto.copiarPropriedadesDoObjetos(this.objectForm, formGroup.value);
    } else {
      this.objectForm = formGroup.value;
    }
    if (!this.saveFunction) {
      const service = this.brainService.obterService(this.obterMetadataClass());
      if (!service) {
        throw new Error('Service para formulário não foi encontrado. Metadaclass utilizado: ' + this.obterMetadataClass.name);
      }
      this.saveFunction = service.salvar.bind(service);
    }

    this.saveFunction(this.objectForm).then(res => {
      this.fecharModal();
      this.afterSaveFunction(this.objectForm);
    });
  }

  ifFieldHasAnnotationDropDown(field: Field, repositoryMetadata: RepositoryMetadata): boolean {
    return MetadataUtils.get(repositoryMetadata).ifFieldHasDecorator(field, Metadata.Decorators.DropDown);
  }

  ifFieldHasAnnotation(field: Field, decorator: Decorator, repositoryMetadata: RepositoryMetadata): boolean {
    const decoratorOccur = MetadataUtils.get(repositoryMetadata).getDecoratorOccurOfField(field, decorator);
    return decoratorOccur !== null;
  }

  ifSimpleField(field: Field, repositoryMetadata: RepositoryMetadata): boolean {
    if (!repositoryMetadata) {
      throw new Error('Repository Metadata está nulo. Classe: ' + this.metadataClass.name + '; Field: ' + field.name);
    }

    return !this.seCampoIsDeTipoMapeadoNoMetadata(field)
    && !this.ifFieldIsArray(field)
    && !this.ifFieldIsBigText(field)
    && !this.ifFieldHasAnnotationDropDown(field, repositoryMetadata)
    && !this.ifFieldHasAnnotation(field, repositoryMetadata.Decorators.Money, repositoryMetadata)
    && !this.ifFieldHasAnnotation(field, repositoryMetadata.Decorators.OnlyInt, repositoryMetadata)
    && !this.ifFieldIsBoolean(field);
  }

  private fecharModal() {
    if (this.ref) {
      this.ref.close(this.objectForm);
    }
  }

  seFieldDependeDeOutroAindaNulo(field: Field): boolean {
    const metadataUtils = MetadataUtils.get(this.repositoryMetadata);
    let retorno = false;
    const arrayOfFieldsQueAsAnotacoesDesteDependem = metadataUtils.getArrayOfFieldsQueAsAnotacoesDesteDependem(field);
    const objetoFormulario = this.obterObjetoPreenchidoPeloFormulario();
    if (arrayOfFieldsQueAsAnotacoesDesteDependem && objetoFormulario) {
      arrayOfFieldsQueAsAnotacoesDesteDependem.forEach((nomePropriedade: string) => {
        const valorPropriedade = UtilsObjeto
        .obterValorDeUmaPropriedadeNoObjeto(
          objetoFormulario,
          nomePropriedade);
        if (valorPropriedade === null || valorPropriedade === undefined) {
          retorno = true;
        }
      });
    }
    return objetoFormulario ? retorno : true;
  }

  private obterObjetoPreenchidoPeloFormulario(): any {
    const edicaoForm = this.edicaoForm ? this.edicaoForm.value : null;
    // console.log('obterObjetoPreenchidoPeloFormulario');
    // console.log(edicaoForm);
    return edicaoForm;
  }

  ifFieldIsBoolean(field: Field): boolean {
    return field.type === 'boolean';
  }

  seValorDoFieldEstaNuloNoForm(field: Field): boolean {
    const valorDoField = this.obterObjetoPreenchidoPeloFormulario()[field.name];
    return valorDoField === undefined || valorDoField === null || (valorDoField && valorDoField === '');
  }

  // beforeSaveEachItemInArray() {
  //   return (objetoInSaving) => this.tratarCompositeIdAntesDeSalvaObjetos(objetoInSaving);
  // }

}
