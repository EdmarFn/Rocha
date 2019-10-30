import { MetadataClass } from 'src/app/specific-commons/utils/metadata-class';
import { Metadata } from './../../metadata';
import { Field } from './field';
import { Decorator } from './decorator';
export class MetadataUtils {


  static getFieldsAsArray(metadataClass: MetadataClass): Field[] {
    return this.getPropertiesAsArray(metadataClass.fields);
    const arrayFields: Field[] = new Array<Field>();
    Object.keys(metadataClass.fields).forEach(key => {
      arrayFields.push(metadataClass.fields[key]);
    });
    return arrayFields;
  }

  static getFields(metadataClass: MetadataClass): Field[] {
    const fields = new Array<Field>();
    Object.keys(metadataClass.fields).forEach(key => {
      fields.push(metadataClass.fields[key] as Field);
    });
    return fields;
  }


  static getField(metadataClass: MetadataClass, nameField: string): Field {
    let fieldRetorno: Field = null;
    this.getFields(metadataClass).forEach(field => {
      if (field.name === nameField) {
        fieldRetorno = field;
      }
    });
    return fieldRetorno;
  }

  static getFieldsWithClassMapped(metadataClass: MetadataClass): Field[] {
    const fields = new Array<Field>();
    Object.keys(metadataClass.fields).forEach(key => {
      const field = metadataClass.fields[key] as Field;
      if (this.seCampoIsDeTipoMapeadoNoMetadata(field) || (this.ifFieldIsArray(field) && this.getClass(this.getGenericTypeOfArrayField(field)) !== null)) {
        fields.push(field);
      }
    });

    return fields;
  }

  static getClass(nameClass: string) {
    const keys = Object.keys(Metadata.Classes);
    let classEncontrada = null;
    keys.forEach(key => {
      const metadataClass = (Metadata.Classes[key] as MetadataClass);
      if (metadataClass.name === nameClass) {
        classEncontrada = metadataClass;
        return;
      }
    });

    return classEncontrada;
  }

  static getPropertiesAsArray(object: any): any[] {
    const arrayFields: Field[] = new Array<Field>();
    Object.keys(object).forEach(key => {
      arrayFields.push(object[key]);
    });
    return arrayFields;
  }

  static ifFieldHasDecorator(field: Field, decorator: Decorator): boolean {
    let hasDecorator = false;
    field.decorators.forEach(decoratorIterate => {
      if (decoratorIterate.name === decorator.name) {
        hasDecorator = true;
      }
    });
    return hasDecorator;
  }



  static seTypeOfFieldIsSameSomeOtherClassInMetadata(field: Field) {
    if (this.getClassInMetadataThatRepresentsTypeOfField(field)) {
      return true;
    } else {
      return false;
    }
  }
  static getClassInMetadataThatRepresentsTypeOfName(nomeTipoField: string): MetadataClass {
    const classes = Metadata.Classes;
    let classeRetorno = null;
    Object.keys(classes).forEach(key => {
      if ((classes[key] as MetadataClass).name === nomeTipoField) {
        classeRetorno = classes[key] as MetadataClass;
        return;
      }
    });
    return classeRetorno;
  }
  static getClassInMetadataThatRepresentsTypeOfField(field: Field): MetadataClass {
    const nomeTipoField = field.type;
    return this.getClassInMetadataThatRepresentsTypeOfName(nomeTipoField);
  }


  static getMetadataClassOfObjectInstance(instanceObject: any): MetadataClass {
    const classes = Metadata.Classes;
    let classeRetorno = null;
    Object.keys(classes).forEach(key => {
      if ((classes[key] as MetadataClass).name === instanceObject.constructor.name) {
        classeRetorno = classes[key] as MetadataClass;
        return;
      }
    });
    return classeRetorno;
  }

  static ifFieldIsArray(field: Field) {
    return field.type.indexOf('Array') !== -1;
  }

  static getGenericTypeOfArrayField(field: Field) {
    if (this.ifFieldIsArray(field)) {
      const match: Array<string> = field.type.match('[a-zA-Z]+[<]([a-zA-Z]+)[>]');
      if (!match || match.length < 2) {
        throw new Error('A busca pelo GenericType não retornou resultado');
      }

      return match[1];
    } else {
      throw new Error('Field is not Array type');
    }
  }

  static seCampoIsDeTipoMapeadoNoMetadata(field: Field): boolean {
    if (field.type !== 'string' && field.type !== 'number' && MetadataUtils.seTypeOfFieldIsSameSomeOtherClassInMetadata(field)) {
      return true;
    } else {
      return false;
    }
  }

}
