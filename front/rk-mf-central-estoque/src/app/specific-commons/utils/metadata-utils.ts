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

  static getFieldsWithClassMapped(metadataClass: MetadataClass): Field[] {
    const fields = new Array<Field>();
    Object.keys(metadataClass.fields).forEach(key => {
      const field = metadataClass.fields[key] as Field;
      if (this.seCampoIsDeTipoMapeadoNoMetadata(field)) {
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

  static getClassInMetadataThatRepresentsTypeOfField(field: Field): MetadataClass {
    const arrayFields: Field[] = new Array<Field>();
    const classes = Metadata.Classes;
    let classeRetorno = null
    Object.keys(classes).forEach(key => {
      if ((classes[key] as MetadataClass).name === field.type) {
        classeRetorno = classes[key] as MetadataClass;
        return;
      }
    });
    return classeRetorno;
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

  static seCampoIsDeTipoMapeadoNoMetadata(field: Field): boolean {
    if (field.type !== 'string' && field.type !== 'number' && MetadataUtils.seTypeOfFieldIsSameSomeOtherClassInMetadata(field)) {
      return true;
    } else {
      return false;
    }
  }

}
