import { RepositoryMetadata } from './../../../commons/metadata-generator/repository-metadata';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MetadataClass } from 'src/commons/metadata-generator/metadata-class';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/api';
import { BrainService } from 'src/app/services-and-entities/brain.service';
import { Field } from 'src/commons/metadata-generator/field';
import { MetadataUtils } from 'src/commons/metadata-generator/metadata-utils';
import { UtilsObjeto } from 'src/commons/classes/uteis/UtilsObjeto';

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'mtec-magic-form-primitive-type',
  templateUrl: './magic-form-primitive-type.component.html',
  styleUrls: ['./magic-form-primitive-type.component.scss']
})
export class MagicFormPrimitiveTypeComponent implements OnInit {

  edicaoForm: FormGroup;
  saveFunction: (item: any) => Promise<any>;
  afterSaveFunction: (item: any) => void;

  objectForm: any;

  constructor(private formBuilder: FormBuilder,
              public config: DynamicDialogConfig,
              public ref: DynamicDialogRef,
              public brainService: BrainService) { }

  ngOnInit() {

    if (this.config.data) {
      this.saveFunction = this.config.data.saveFunction;
      this.afterSaveFunction = this.config.data.afterSave;
    }
    this.edicaoForm = this.construirForm();
  }
  obterFieldsDaMetadataClass(repositoryMetadata: RepositoryMetadata, metadataClass: MetadataClass): Field[] {
    return MetadataUtils.get(repositoryMetadata).getFieldsAsArray(metadataClass);
  }

  private construirForm(): FormGroup {
    const objetoToParameterGroup = {};
    // tslint:disable-next-line:no-string-literal
    objetoToParameterGroup['value'] =
      ['', Validators.required];
    return this.formBuilder.group(objetoToParameterGroup);
  }

  salvar(formGroup: FormGroup) {
    if (this.objectForm) {
      UtilsObjeto.copiarPropriedadesDoObjetos(this.objectForm, formGroup.value);
    } else {
      this.objectForm = formGroup.value.value;
    }
    if (!this.saveFunction) {
      throw new Error('Save function não foi informado');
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
