import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { GenericService } from 'src/commons/classes/core/generic.service';
import { MetadataClass } from 'src/app/specific-commons/utils/metadata-class';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/api';
import { BrainService } from 'src/app/services-and-entities/brain.service';
import { Field } from 'src/app/specific-commons/utils/field';
import { MetadataUtils } from 'src/app/specific-commons/utils/metadata-utils';
import { forkJoin } from 'rxjs';
import { IdentificavelENomeavel } from 'src/commons/interfaces/utils/IdentificavelENomeavel';
import { UtilsComponentsPrime } from 'src/commons/classes/uteis/UtilsComponentsPrime';
import { Metadata } from 'src/app/metadata';
import { ItemDropDown } from 'src/commons/interfaces/utils/ItemDropDown';
import { UtilsObjeto } from 'src/commons/classes/uteis/UtilsObjeto';

interface RepositorioOpcoesTiposMedatadata {
  metadataClass: MetadataClass;
  itemsDisponiveisEscolha: ItemDropDown[];
}

@Component({
  selector: 'mtec-magic-form',
  templateUrl: './magic-form.component.html',
  styleUrls: ['./magic-form.component.scss'],
  providers: [BrainService]
})
export class MagicFormComponent implements OnInit {


  edicaoForm: FormGroup;
  servicePrincipal: GenericService<any>;
  metadataClass: MetadataClass;
  saveFunction: (item: any) => Promise<any>;
  afterSaveFunction: (item: any) => void;
  repositoriosOpcoesTiposMedatadata: RepositorioOpcoesTiposMedatadata[] = new Array<RepositorioOpcoesTiposMedatadata>();
  private flagRepositoriosJaCarregados = false;
  private promisesThatLoadRepositories: Promise<any>[] = new Array<Promise<any>>();

  objectForm: any;

  constructor(private formBuilder: FormBuilder,
              public config: DynamicDialogConfig,
              public ref: DynamicDialogRef,
              public brainService: BrainService) { }

  ngOnInit() {
    this.servicePrincipal = this.brainService.obterService(this.obterMetadataClass());
    if (this.config.data) {
      this.objectForm = this.config.data.objectForm;
      this.saveFunction = this.config.data.saveFunction;
      this.metadataClass = this.config.data.metadataClass;
      if (!this.objectForm) {
        this.objectForm = this.metadataClass.newInstance();
      }
      this.afterSaveFunction = this.config.data.afterSave;
    }
    this.edicaoForm = this.construirForm(this.obterMetadataClass(), this.objectForm);
  }

  obterMetadataClass(): MetadataClass {
    return this.metadataClass;
  }

  obterFieldsDaMetadataClass(metadataClass: MetadataClass): Field[] {
    return MetadataUtils.getFieldsAsArray(metadataClass);
  }

  private construirForm(metadataClass: MetadataClass, objectForm: any): FormGroup {
    const fields: Field[] = this.obterFieldsDaMetadataClass(metadataClass);
    const objetoToParameterGroup = {};
    let textoParametroGroupToEval = '{';
    fields.forEach((field: Field, index) => {
      if (this.seCampoIsDeTipoMapeadoNoMetadata(field)) {
        this.promisesThatLoadRepositories.push(this.adicionarRepositorioDeOpcoesParaSelecao(field, metadataClass));
      }
      objetoToParameterGroup[field.name] = [objectForm ? objectForm[field.name] : '', this.ifFieldIsId(field) ? null : Validators.required];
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


  private adicionarRepositorioDeOpcoesParaSelecao(field: Field, metadataClass: MetadataClass): Promise<any> {
    return this.brainService.obterService(MetadataUtils.getClassInMetadataThatRepresentsTypeOfField(field))
      .listarTodosAtivos()
      .then((items: Array<IdentificavelENomeavel<any>>) => {
        const listItemDropDown = UtilsComponentsPrime
          .toListItemDropDown(items, (item) => item, (item: IdentificavelENomeavel<any>) => item.getNome());
        this.repositoriosOpcoesTiposMedatadata.push({ metadataClass, itemsDisponiveisEscolha: listItemDropDown });
      });
  }

  seCampoIsDeTipoMapeadoNoMetadata(field: Field): boolean {
    return MetadataUtils.seCampoIsDeTipoMapeadoNoMetadata(field);
  }

  ifFieldIsId(field: Field) {
    return MetadataUtils.ifFieldHasDecorator(field, Metadata.Decorators.Id);
  }

  obterMetadataDoTipoDoCampo(field: Field): MetadataClass {
    return MetadataUtils.getClassInMetadataThatRepresentsTypeOfField(field);
  }

  obterOpcoesDisponiveisSelecao(metadataClass: MetadataClass): Array<ItemDropDown> {
    const repositoriosEncontrados = this.repositoriosOpcoesTiposMedatadata.filter((repositorio: RepositorioOpcoesTiposMedatadata) => {
      return repositorio.metadataClass === metadataClass;
    });
    if (!this.flagRepositoriosJaCarregados
    && (repositoriosEncontrados.length === 0
    || repositoriosEncontrados.length > 1)) {
      return [];
    } else if (repositoriosEncontrados.length === 0) {
      throw new Error('Houve falha na busca por um repositório!');
    } else if (repositoriosEncontrados.length > 1) {
      throw new Error('Mais de um repositório foi encontrado na busca por repositórios!');
    }

    return repositoriosEncontrados[0].itemsDisponiveisEscolha;
  }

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

  private fecharModal() {
    if (this.ref) {
      this.ref.close(this.objectForm);
    }
  }
}
