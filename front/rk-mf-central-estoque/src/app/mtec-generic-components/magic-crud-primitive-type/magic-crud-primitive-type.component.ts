import { UtilsString } from '../../../commons/classes/uteis/UtilsString';
import { UtilsArray } from '../../../commons/classes/uteis/UtilsArray';
import { MagicFormComponent } from '../magic-form/magic-form.component';
import { Component, OnInit, Input, forwardRef, AfterViewInit } from '@angular/core';
import { ConfiguracaoColuna, ConfiguracaoColunaBuilder } from '@magmatec/mtec-simple-table-generic';
import { BrainService } from 'src/app/services-and-entities/brain.service';
import { ConfirmationService, DialogService } from 'primeng/api';
import { ObjetoSpringDataRestIdentificavelENomeavel } from 'src/commons/interfaces/utils/ObjetoSpringDataRestIdentificavel';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { MagicFormPrimitiveTypeComponent } from '../magic-form-primitive-type/magic-form-primitive-type.component';


@Component({
  // tslint:disable-next-line:component-selector
  selector: 'mtec-magic-crud-primitive-type',
  templateUrl: './magic-crud-primitive-type.component.html',
  styleUrls: ['./magic-crud-primitive-type.component.scss'],
  providers: [ConfirmationService, DialogService, {
    provide: NG_VALUE_ACCESSOR,
    multi: true,
    useExisting: forwardRef(() => MagicCrudPrimitiveTypeComponent),
  }],
  entryComponents: [MagicFormComponent, MagicFormPrimitiveTypeComponent],
})
export class MagicCrudPrimitiveTypeComponent implements OnInit, AfterViewInit, ControlValueAccessor {
  ngAfterViewInit(): void {
    this.saveFunction = this.loadSaveFunction();
    this.deleteFunction = this.loadDeleteFunction();
  }


  // get accessor
  get value(): any {
    if (this.valorFormControl && this.valorFormControl.length !== this.count) {
      this.count = this.valorFormControl.length;
      this.onChangeCallback(this.valorFormControl);
    }
    return this.valorFormControl;
  }

  // set accessor including call the onchange callback
  set value(v: any) {
    if (v !== this.valorFormControl) {
      this.valorFormControl = v;
      this.onChangeCallback(v);
    }
  }

  constructor(public brainService: BrainService,
              private confirmationService: ConfirmationService,
              private dialogService: DialogService) { }


  // form control
  // tslint:disable-next-line:member-ordering
  public valorFormControl: Array<any>;
  // tslint:disable-next-line:member-ordering
  count = 0;
  // tslint:disable-next-line:member-ordering
  public onTouchedCallback: () => void;
  // tslint:disable-next-line:member-ordering
  public onChangeCallback: (_: any) => void;




  // tslint:disable-next-line:member-ordering
  @Input()
  private primitiveType: string;

  // tslint:disable-next-line:member-ordering
  public configuracoesColunas: Array<ConfiguracaoColuna> = new Array<ConfiguracaoColuna>();


  // tslint:disable-next-line:member-ordering
  @Input()
  saveFunction: (item: ObjetoSpringDataRestIdentificavelENomeavel<any>) => Promise<any>;

  // tslint:disable-next-line:member-ordering
  @Input()
  deleteFunction: (item: ObjetoSpringDataRestIdentificavelENomeavel<any>) => Promise<any>;

  writeValue(obj: any): void {
    this.valorFormControl = obj;
  }
  registerOnChange(fn: any): void {
    this.onChangeCallback = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouchedCallback = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
    throw new Error('Method not implemented.');
  }

  ngOnInit() {
    this.carregarConfiguracoesColunas();
  }

  carregarConfiguracoesColunas() {
    UtilsArray.clear(this.configuracoesColunas);
    const nameField = 'value';
    this.configuracoesColunas.push(new ConfiguracaoColuna('value', 'valor', false, null, (rowData: any) => {
      return new Promise((resolve, reject) => {
        resolve(rowData);
      });

    }));
    this.configuracoesColunas.push(ConfiguracaoColunaBuilder.new()
    // .addBotao('fas fa-edit', 'ui-button-info', null, (item: any) => {

    //   this.abrirFormulario(item);

    // }, 'teste')
    .addBotao('fas fa-trash', 'ui-button-danger', null, (item: ObjetoSpringDataRestIdentificavelENomeavel<any>) => {
      this.excluirItem(item);
    }, 'teste').build());
  }

  public abrirFormulario(item: any) {
    this.dialogService.open(MagicFormPrimitiveTypeComponent, {
      data: {
            saveFunction: this.saveFunction,
            afterSave: (object) => this.afterSave(object) },
      header: 'Formulário ' + UtilsString.toTitleCaseWithSpace(''),
      width: '70%'
    });
  }

  loadDeleteFunction() {
    if (this.deleteFunction) {
      return this.deleteFunction;
    } else if (this.valorFormControl) {
      return (item) => {
        return new Promise<any>((resolve, reject) => {
        UtilsArray.excluirDoArray(this.value, item);
        resolve(item);
        });
      };
    }
  }

  loadSaveFunction() {
    if (this.saveFunction) {
      return this.saveFunction;
    } else if (this.valorFormControl) {
      return (item) => {
        return new Promise<any>((resolve, reject) => {
        this.salvarNaLista(this.valorFormControl, item);
        resolve(item);
        });
      };
    }

    return null;
  }

  private salvarNaLista(lista: Array<any>, item: any) {
    // const indiceDoObjetoNaLista = UtilsArray
    // .obterIndiceDoObjetoNaListaPorFuncaoDeComparacao(this.valorFormControl,
    //    (itemInner: any) => {
    //   return itemInner.getId && item && item.getId && item.getId() && itemInner.getId() && itemInner.getId() === item.getId();
    // });
    // if (indiceDoObjetoNaLista === -1) {
      lista.push(item);
    // } else {
      // lista[indiceDoObjetoNaLista] = item;
    // }
  }

  refreshTable() {
    this.carregarConfiguracoesColunas();
  }

  afterSave(objeto: ObjetoSpringDataRestIdentificavelENomeavel<any>) {
    this.refreshTable();
  }

  excluirItem<T extends ObjetoSpringDataRestIdentificavelENomeavel<any>>(objeto: T) {
    this.confirmationService.confirm({
        message: 'Deseja realmente excluir este item?',
        accept: () => {
            this.deleteFunction(objeto);
        }
    });
}

onObjetoSelecionado(item: ObjetoSpringDataRestIdentificavelENomeavel<any>) {

}

}

