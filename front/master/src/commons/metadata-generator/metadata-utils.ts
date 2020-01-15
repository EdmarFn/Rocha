import { MetadataClass } from 'src/commons/metadata-generator/metadata-class';
// import { Metadata } from '../../app/metadata';
import { Field } from './field';
import { Decorator } from 'src/commons/metadata-generator/decorator';
import { RepositoryMetadata } from '././repository-metadata';
// import { Metadata } from 'src/app/metadata';




export class MetadataUtils {

  constructor(private metadata: RepositoryMetadata) {

  }

  static get(metadata: RepositoryMetadata) {
    return new MetadataUtils(metadata);
  }


  getFieldsAsArray(metadataClass: MetadataClass): Field[] {
    return this.getPropertiesAsArray(metadataClass.fields);
    const arrayFields: Field[] = new Array<Field>();
    Object.keys(metadataClass.fields).forEach(key => {
      arrayFields.push(metadataClass.fields[key]);
    });
    return arrayFields;
  }

  getFields(metadataClass: MetadataClass): Field[] {
    const fields = new Array<Field>();
    Object.keys(metadataClass.fields).forEach(key => {
      fields.push(metadataClass.fields[key] as Field);
    });
    return fields;
  }


  getField(metadataClass: MetadataClass, nameField: string): Field {
    let fieldRetorno: Field = null;
    this.getFields(metadataClass).forEach(field => {
      if (field.name === nameField) {
        fieldRetorno = field;
      }
    });
    return fieldRetorno;
  }

  getFieldsWithClassMapped(metadataClass: MetadataClass): Field[] {
    const fields = new Array<Field>();
    Object.keys(metadataClass.fields).forEach(key => {
      const field = metadataClass.fields[key] as Field;
      if (this.seCampoIsDeTipoMapeadoNoMetadata(field) || (this.ifFieldIsArray(field) && this.getClass(this.getGenericTypeOfArrayField(field)) !== null)) {
        fields.push(field);
      }
    });

    return fields;
  }

  getClass(nameClass: string) {
    const keys = Object.keys(this.metadata.Classes);
    let classEncontrada = null;
    keys.forEach(key => {
      const metadataClass = (this.metadata.Classes[key] as MetadataClass);
      if (metadataClass.name === nameClass) {
        classEncontrada = metadataClass;
        return;
      }
    });

    return classEncontrada;
  }

  getPropertiesAsArray(object: any): any[] {
    const arrayFields: Field[] = new Array<Field>();
    Object.keys(object).forEach(key => {
      arrayFields.push(object[key]);
    });
    return arrayFields;
  }

  ifFieldHasDecorator(field: Field, decorator: Decorator): boolean {
    let hasDecorator = false;
    field.decorators.forEach(decoratorIterate => {
      if (decoratorIterate.name === decorator.name) {
        hasDecorator = true;
      }
    });
    return hasDecorator;
  }



  seTypeOfFieldIsSameSomeOtherClassInMetadata(field: Field) {
    if (this.getClassInMetadataThatRepresentsTypeOfField(field)) {
      return true;
    } else {
      return false;
    }
  }
  getClassInMetadataThatRepresentsTypeOfName(nomeTipoField: string): MetadataClass {
    const classes = this.metadata.Classes;
    let classeRetorno = null;
    Object.keys(classes).forEach(key => {
      if ((classes[key] as MetadataClass).name === nomeTipoField) {
        classeRetorno = classes[key] as MetadataClass;
        return;
      }
    });
    return classeRetorno;
  }
  getClassInMetadataThatRepresentsTypeOfField(field: Field): MetadataClass {
    const nomeTipoField = field.type;
    return this.getClassInMetadataThatRepresentsTypeOfName(nomeTipoField);
  }


  getMetadataClassOfObjectInstance(instanceObject: any): MetadataClass {
    const classes = this.metadata.Classes;
    let classeRetorno = null;
    Object.keys(classes).forEach(key => {
      if ((classes[key] as MetadataClass).name === instanceObject.constructor.name) {
        classeRetorno = classes[key] as MetadataClass;
        return;
      }
    });
    return classeRetorno;
  }

  ifFieldIsArray(field: Field) {
    return field.type.indexOf('Array') !== -1;
  }

  getGenericTypeOfArrayField(field: Field) {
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

  seCampoIsDeTipoMapeadoNoMetadata(field: Field): boolean {
    if (field.type !== 'string' && field.type !== 'number' && this.seTypeOfFieldIsSameSomeOtherClassInMetadata(field)) {
      return true;
    } else {
      return false;
    }
  }

}
