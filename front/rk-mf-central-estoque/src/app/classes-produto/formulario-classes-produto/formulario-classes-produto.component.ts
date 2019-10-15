import { MetadataClass } from 'src/app/specific-commons/utils/metadata-class';
import { UtilsComponentsPrime } from './../../../commons/classes/uteis/UtilsComponentsPrime';
import { ItemDropDown } from './../../../commons/interfaces/utils/ItemDropDown';
import { MetadataUtils } from './../../specific-commons/utils/metadata-utils';
import { GenericService } from 'src/commons/classes/core/generic.service';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { DynamicDialogConfig } from 'primeng/api';
import { BrainService } from 'src/app/services-and-entities/brain.service';
import { Field } from 'src/app/specific-commons/utils/field';
import { IdentificavelENomeavel } from 'src/commons/interfaces/utils/IdentificavelENomeavel';

interface RepositorioOpcoesTiposMedatadata {
  metadataClass: MetadataClass;
  itemsDisponiveisEscolha: ItemDropDown[];

}

@Component({
  selector: 'app-formulario-classes-produto',
  templateUrl: './formulario-classes-produto.component.html',
  styleUrls: ['./formulario-classes-produto.component.scss'],
  providers: [BrainService]
})
export class FormularioClassesProdutoComponent implements OnInit {

  edicaoForm: FormGroup;
  servicePrincipal: GenericService<any>;
  repositoriosOpcoesTiposMedatadata: RepositorioOpcoesTiposMedatadata[] = new Array<RepositorioOpcoesTiposMedatadata>();


  constructor(private formBuilder: FormBuilder, public config: DynamicDialogConfig, public brainService: BrainService) { }

  ngOnInit() {
    this.servicePrincipal = this.brainService.obterService(this.obterMetadataClass());
    this.edicaoForm = this.construirForm(this.obterMetadataClass());
  //   this.edicaoForm = this.formBuilder.group({
  //     userName: ['', Validators.required],
  //     password: ['', Validators.required]
  // });
  }

  obterMetadataClass(): MetadataClass {
    return this.config.data.metadataClass;
  }

  obterFieldsDaMetadataClass(metadataClass: MetadataClass): Field[] {
    return MetadataUtils.getFieldsAsArray(metadataClass);
  }

  private construirForm(metadataClass: MetadataClass): FormGroup {
    const fields: Field[] = this.obterFieldsDaMetadataClass(metadataClass);
    const objetoToParameterGroup = {};
    let textoParametroGroupToEval = '{';
    fields.forEach((field: Field, index) => {
      if (this.seCampoIsDeTipoMapeadoNoMetadata(field)) {
        this.adicionarRepositorioDeOpcoesParaSelecao(field, metadataClass);
      }
      objetoToParameterGroup[field.name] = ['', Validators.required];
    });
    textoParametroGroupToEval += '}';

    return this.formBuilder.group(objetoToParameterGroup);
  }


  private adicionarRepositorioDeOpcoesParaSelecao(field: Field, metadataClass: MetadataClass) {
    this.brainService.obterService(MetadataUtils.getClassInMetadataThatRepresentsTypeOfField(field))
      .listarAtivos()
      .then((items: Array<IdentificavelENomeavel<any>>) => {
        const listItemDropDown = UtilsComponentsPrime
          .toListItemDropDown(items, (item) => item, (item: IdentificavelENomeavel<any>) => item.getNome());
        this.repositoriosOpcoesTiposMedatadata.push({ metadataClass, itemsDisponiveisEscolha: listItemDropDown });
      });
  }

  seCampoIsDeTipoMapeadoNoMetadata(field: Field): boolean {
    if (field.type !== 'string' && field.type !== 'number' && MetadataUtils.seTypeOfFieldIsSameSomeOtherClassInMetadata(field)) {
      return true;
    } else {
      return false;
    }
  }

  obterMetadataDoTipoDoCampo(field: Field): MetadataClass {
    return MetadataUtils.getClassInMetadataThatRepresentsTypeOfField(field);
  }

  obterOpcoesDisponiveisSelecao(metadataClass: MetadataClass): Array<ItemDropDown> {
    const repositoriosEncontrados = this.repositoriosOpcoesTiposMedatadata.filter((repositorio: RepositorioOpcoesTiposMedatadata) => {
      return repositorio.metadataClass === metadataClass;
    });

    if (repositoriosEncontrados.length === 0) {
      throw new Error('Houve falha na busca por um repositório!');
    } else if(repositoriosEncontrados.length > 1) {
      throw new Error('Mas de um repositório foi encontrado na busca por repositórios!');
    }

    return repositoriosEncontrados[0].itemsDisponiveisEscolha;
  }
}
